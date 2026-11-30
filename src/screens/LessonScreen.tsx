import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Navigate, useNavigate, useParams } from "react-router";
import { Button } from "../components/Button";
import { LEVEL_COLOR, LEVEL_TONE } from "../components/colors";
import { FeedbackSheet } from "../components/FeedbackSheet";
import { CloseIcon } from "../components/Icons";
import { Mascot } from "../components/Mascot";
import { ProgressBar } from "../components/ProgressBar";
import { QuestionView, type AnswerValue } from "../components/questions/QuestionView";
import { ConceptCard, TeachCard } from "../components/TeachCard";
import { LESSON_BY_ID } from "../data/lessons";
import { evaluate, hasAnswer, type Evaluation } from "../engine/evaluate";
import { generateLesson, generateReview } from "../engine/generateLesson";
import { computeStars, computeXp, type Stars } from "../engine/scoring";
import type { Level, Question } from "../engine/types";
import { playSound } from "../lib/sound";
import { unlockedElements, unlockedLevel, useAppStore, isUnlocked } from "../store/useAppStore";
import { ResultView } from "./ResultView";

type Phase = "teach" | "quiz" | "result";

interface QueueItem {
  question: Question;
  retry: boolean;
  key: string;
}

interface Outcome {
  stars: Stars;
  accuracy: number;
  xp: number;
}

export function LessonScreen({ mode }: { mode: "lesson" | "review" }) {
  const { lessonId = "" } = useParams();
  const progress = useAppStore((s) => s.progress);
  const lesson = LESSON_BY_ID[lessonId];

  const [runId, setRunId] = useState(0);

  if (mode === "lesson" && (!lesson || !isUnlocked(lessonId, progress))) return <Navigate to="/" replace />;
  return (
    <LessonRun
      key={`${mode}:${lessonId}:${runId}`}
      mode={mode}
      lessonId={lessonId}
      onRestart={() => setRunId((r) => r + 1)}
    />
  );
}

interface RunProps {
  mode: "lesson" | "review";
  lessonId: string;
  onRestart: () => void;
}

function LessonRun({ mode, lessonId, onRestart }: RunProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const locale = useAppStore((s) => s.locale);
  const completeLesson = useAppStore((s) => s.completeLesson);
  const completeReview = useAppStore((s) => s.completeReview);

  const [level] = useState<Level>(() =>
    mode === "lesson" ? LESSON_BY_ID[lessonId].level : unlockedLevel(useAppStore.getState().progress),
  );

  const [session] = useState(() => {
    const state = useAppStore.getState();
    const weak = Object.keys(state.weakElements);
    if (mode === "review") {
      const known = [...unlockedElements(state.progress)];
      const questions = weak.length ? generateReview(weak, known, level, locale, Math.random) : [];
      return { questions, teach: [] as string[], conceptCard: false };
    }
    return generateLesson(lessonId, locale, { rng: Math.random, weak });
  });

  const hasIntro = session.teach.length > 0 || session.conceptCard;
  const [phase, setPhase] = useState<Phase>(hasIntro ? "teach" : "quiz");
  const [teachIndex, setTeachIndex] = useState(0);
  const [queue, setQueue] = useState<QueueItem[]>(() =>
    session.questions.map((q, i) => ({ question: q, retry: false, key: `${q.id}@${i}` })),
  );
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<AnswerValue>(null);
  const [evaluation, setEvaluation] = useState<Evaluation | null>(null);
  const [matchTitle, setMatchTitle] = useState<string | undefined>();
  const [done, setDone] = useState(0);
  const [firstTry, setFirstTry] = useState(0);
  const [retryOk, setRetryOk] = useState(0);
  const [failed, setFailed] = useState<string[]>([]);
  const [correctEls, setCorrectEls] = useState<string[]>([]);
  const [confirmExit, setConfirmExit] = useState(false);
  const [outcome, setOutcome] = useState<Outcome | null>(null);

  const total = session.questions.length;
  const item = queue[index];
  const color = LEVEL_COLOR[level];
  const tone = LEVEL_TONE[level];

  const registerResult = useCallback(
    (ev: Evaluation) => {
      if (!item) return;
      const el = item.question.element;
      const ok = ev.status === "correct";
      playSound(ok ? "correct" : "wrong");
      if (ok && el) setCorrectEls((c) => [...c, el]);
      if (!ok && el) setFailed((f) => (f.includes(el) ? f : [...f, el]));
      if (!item.retry) {
        if (ok) setFirstTry((n) => n + 1);
        else setQueue((qs) => [...qs, { question: item.question, retry: true, key: `${item.key}~retry` }]);
      } else if (ok) {
        setRetryOk((n) => n + 1);
      }
      setEvaluation(ev);
    },
    [item],
  );

  const check = useCallback(() => {
    if (!item || evaluation || !hasAnswer(item.question, answer)) return;
    registerResult(evaluate(item.question, answer, locale));
  }, [item, evaluation, answer, locale, registerResult]);

  const onMatchComplete = (mistakes: number) => {
    setMatchTitle(mistakes === 0 ? t("feedback.matchDone") : t("feedback.matchWithErrors"));
    registerResult({ status: mistakes === 0 ? "correct" : "wrong", notes: [] });
  };

  const finish = useCallback(() => {
    const accuracy = total ? firstTry / total : 0;
    const stars = computeStars(accuracy);
    const xp = computeXp(firstTry, retryOk, mode === "lesson");
    if (mode === "lesson") completeLesson(lessonId, stars, xp, failed);
    else completeReview(xp, correctEls, failed);
    setOutcome({ stars, accuracy, xp });
    setPhase("result");
  }, [total, firstTry, retryOk, mode, completeLesson, completeReview, lessonId, failed, correctEls]);

  const next = useCallback(() => {
    if (!item || !evaluation) return;
    if (evaluation.status === "correct" || item.retry) setDone((d) => d + 1);
    setEvaluation(null);
    setMatchTitle(undefined);
    setAnswer(null);
    if (index + 1 < queue.length) setIndex(index + 1);
    else finish();
  }, [item, evaluation, index, queue.length, finish]);

  const advanceTeach = useCallback(() => {
    const count = session.conceptCard ? 1 : session.teach.length;
    if (teachIndex + 1 < count) setTeachIndex(teachIndex + 1);
    else setPhase("quiz");
  }, [session, teachIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Enter" || confirmExit) return;
      if (e.target instanceof HTMLInputElement && !evaluation) return;
      e.preventDefault();
      if (phase === "teach") advanceTeach();
      else if (phase === "quiz") {
        if (evaluation) next();
        else check();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, evaluation, next, check, advanceTeach, confirmExit]);

  if (mode === "review" && total === 0) {
    return (
      <div className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-6 px-6 text-center">
        <Mascot mood="cheer" />
        <p className="text-xl font-extrabold">{t("review.empty")}</p>
        <Button tone="easy" onClick={() => navigate("/")}>
          {t("lesson.continue")}
        </Button>
      </div>
    );
  }

  if (phase === "result" && outcome) {
    return (
      <ResultView
        stars={outcome.stars}
        accuracy={outcome.accuracy}
        xp={outcome.xp}
        review={mode === "review"}
        tone={tone}
        onContinue={() => navigate("/")}
        onRetry={onRestart}
      />
    );
  }

  const slide = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : { initial: { opacity: 0, x: 40 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -40 } };

  const showRetryBanner = phase === "quiz" && item?.retry && !queue[index - 1]?.retry;

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col px-5">
      <header className="sticky top-0 z-20 flex items-center gap-4 bg-bg py-4">
        <button
          type="button"
          onClick={() => setConfirmExit(true)}
          aria-label={t("lesson.exit")}
          className="rounded-lg p-1 text-muted hover:bg-line"
        >
          <CloseIcon />
        </button>
        <ProgressBar value={phase === "teach" ? 0 : done / Math.max(total, 1)} color={color} />
      </header>

      <main className="flex flex-1 flex-col pt-2 pb-48">
        <AnimatePresence mode="wait">
          {phase === "teach" ? (
            <motion.div key={`teach-${teachIndex}`} {...slide} transition={{ duration: 0.25 }}>
              {session.conceptCard ? (
                <ConceptCard lessonId={lessonId} />
              ) : (
                <TeachCard symbol={session.teach[teachIndex]} />
              )}
            </motion.div>
          ) : item ? (
            <motion.div key={item.key} {...slide} transition={{ duration: 0.25 }} className="flex flex-col gap-6">
              {showRetryBanner && (
                <p className="rounded-xl bg-amber-50 px-4 py-2 text-center font-bold text-amber-800">
                  {t("lesson.retryBanner")}
                </p>
              )}
              <h1 className="text-2xl leading-snug font-extrabold">{item.question.prompt}</h1>
              <QuestionView
                question={item.question}
                answer={answer}
                onAnswer={(v) => !evaluation && setAnswer(v)}
                onSubmit={check}
                onMatchComplete={onMatchComplete}
                result={evaluation?.status ?? null}
              />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </main>

      {phase === "teach" && (
        <footer className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-line bg-surface">
          <div className="mx-auto max-w-md px-5 py-4">
            <Button tone={tone} block onClick={advanceTeach}>
              {teachIndex + 1 < (session.conceptCard ? 1 : session.teach.length) ? t("teach.next") : t("teach.gotIt")}
            </Button>
          </div>
        </footer>
      )}

      {phase === "quiz" && item && !evaluation && item.question.kind !== "matchPairs" && (
        <footer className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-line bg-surface">
          <div className="mx-auto max-w-md px-5 py-4">
            <Button tone={tone} block disabled={!hasAnswer(item.question, answer)} onClick={check}>
              {t("lesson.check")}
            </Button>
          </div>
        </footer>
      )}

      {evaluation && item && (
        <FeedbackSheet
          evaluation={evaluation}
          explanation={item.question.explanation}
          title={matchTitle}
          onContinue={next}
        />
      )}

      {confirmExit && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/30 p-4 sm:items-center" role="dialog" aria-modal>
          <div className="w-full max-w-sm rounded-3xl bg-surface p-6 text-center shadow-xl">
            <Mascot mood="think" size={72} />
            <p className="mt-3 mb-5 text-lg font-bold">{t("lesson.exitConfirm")}</p>
            <div className="flex flex-col gap-3">
              <Button tone={tone} block onClick={() => setConfirmExit(false)} autoFocus>
                {t("lesson.stay")}
              </Button>
              <Button tone="neutral" block onClick={() => navigate("/")}>
                {t("lesson.exit")}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
