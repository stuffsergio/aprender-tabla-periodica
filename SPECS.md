# SPECS — Aprende la Tabla Periódica (v1)

Especificación completa para implementar la primera versión de una web educativa, estilo Duolingo, para que alumnado de **3º ESO** que ve la tabla periódica por primera vez aprenda los **31 elementos principales**. Este documento es la fuente de verdad: el agente que lo implemente no debe necesitar más contexto.

---

## 0. Resumen

| Aspecto | Decisión |
|---|---|
| Público | Alumnado de 3º ESO (14-15 años), primera vez con la tabla periódica. Tono cercano, infantil-juvenil. |
| Contenido | 31 elementos, 3 niveles (Fácil, Intermedio, Difícil), 14 lecciones de ~10 preguntas. |
| Idiomas | Español (`es`) y Portugués de Portugal (`pt`, variante pt-PT). Seleccionable en **Ajustes**. |
| Stack | Vite + React 19 + TypeScript + Tailwind CSS v4 + Motion. |
| Persistencia | Solo cliente, `localStorage` (sin backend, sin login). |
| Despliegue | Docker (build multi-etapa) + nginx, en un VPS. |
| Filosofía | Enseñar primero, evaluar después. Diseño minimalista, sin castigos (sin vidas). |

Requisitos del entorno: **Node 22 LTS** y npm para desarrollar; **Docker** + Docker Compose v2 para desplegar. (En la máquina actual no están instalados: el agente debe indicarlo o instalarlos si tiene permisos.)

---

## 1. Referencias analizadas y qué mejoramos

| Referencia | Qué hace bien | Qué le falta / mejoramos |
|---|---|---|
| [Elemendle – primeros 20](https://elemendle.com/es/learn/first-20-elements) | Explica la regla de mayúsculas y por qué Na y K. | No tiene progresión por niveles ni repetición de fallos. |
| [tablaperiodicapdf – 3º ESO](https://tablaperiodicapdf.com/tabla-periodica-3-eso/) | Define el temario: 20 primeros + Fe, Cu, Zn, Ag, Au, Hg, Pb + halógenos + gases nobles. | Es un PDF estático, no interactivo. |
| [Elemio](https://www.figbell.com/es/elemio) | Distractores con elementos confundibles, fallos que vuelven. | Pensada para adultos, mucha información. |
| [Periodic Table Online – juegos](https://www.periodic-table.online/es/play) | Variedad: test, emparejar, localizar en tabla. | Juegos sueltos sin camino de aprendizaje; 118 elementos. |
| [Educaplay – map quiz](https://www.educaplay.com/learning-resources/8152082-tabla_periodica.html) | Ubicar en la tabla. | Precisión media del 59%: sin andamiaje previo. |
| Apps Google Play ("Elementos y la Tabla periódica", "Tabla Periódica – Game") | Niveles, flashcards. | Reseñas: "salen siempre los mismos elementos", "no te dicen la corrección cuando fallas", no se puede elegir subconjunto. |

**Mejoras que implementamos:**
1. **Tarjetas de enseñanza** de cada elemento nuevo antes de preguntar por él.
2. **Explicación tras cada respuesta** (acierto o fallo): truco, origen latino o dato cotidiano.
3. **Reparto equilibrado**: cada elemento nuevo de la lección aparece al menos 2 veces.
4. **Repetición de fallos** al final de la lección (estilo Duolingo) y modo "Repasar fallos".
5. **Sin vidas**: 1-3 estrellas según aciertos. Siempre se puede terminar.
6. **Pista "¡Casi!"** cuando el único error es de mayúsculas/minúsculas o de tilde.
7. **Distractores inteligentes**: elementos que de verdad se confunden (S/Si/Na, P/K, Ar/Ag…).
8. **Subconjunto acotado** al temario de 3º ESO (31 elementos, no 118).

---

## 2. Stack técnico

- **Vite** (última estable) con plantilla `react-ts`. **React 19**, **TypeScript** estricto.
- **Tailwind CSS v4** con `@tailwindcss/vite`. Sin `tailwind.config.js`: tokens en `@theme` dentro de `src/index.css`.
- **Motion** (`npm i motion`), import desde `"motion/react"`.
- **react-router** (v7, modo librería con `BrowserRouter`).
- **zustand** + middleware `persist` (localStorage).
- **i18next** + **react-i18next** (sin backend de carga: recursos importados estáticamente).
- **@fontsource/nunito** (pesos 400, 700, 800) autoalojada, sin llamadas a Google Fonts.
- **Vitest** para tests unitarios del motor.
- Sin librerías de UI. Sin backend.

### Comandos

```bash
npm create vite@latest . -- --template react-ts
npm i motion react-router zustand i18next react-i18next @fontsource/nunito
npm i -D tailwindcss @tailwindcss/vite vitest
```

`vite.config.ts`:

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

Scripts de `package.json`: `dev`, `build` (`tsc -b && vite build`), `preview`, `test` (`vitest run`).

---

## 3. Arquitectura

```mermaid
flowchart LR
  elementsData[elements.ts] --> generator[generateLesson]
  lessonsData[lessons.ts] --> generator
  concepts["concepts es/pt"] --> generator
  generator --> lessonScreen[LessonScreen]
  lessonScreen --> store["zustand persist"]
  settingsScreen[SettingsScreen] --> store
  store --> home["HomeScreen: mapa de lecciones"]
  store --> i18n[i18next]
```

### Estructura de carpetas

```
src/
  main.tsx                 # monta <App/>, importa index.css, fuentes e i18n
  App.tsx                  # rutas + layout con barra de navegación inferior
  index.css                # @import "tailwindcss"; @theme {...}
  i18n/
    index.ts               # init i18next, idioma desde store
    es.json                # UI + nombres de elementos + datos de tarjetas + plantillas
    pt.json                # idem en pt-PT
  content/
    concepts.es.ts         # preguntas de concepto en español
    concepts.pt.ts         # mismas preguntas (mismos ids) en pt-PT
  data/
    elements.ts            # 31 elementos (datos no traducibles)
    lessons.ts             # niveles y lecciones
  engine/
    types.ts               # tipos Question, Lesson, etc.
    random.ts              # shuffle, sample (con semilla opcional para tests)
    distractors.ts
    templates.ts           # generadores de preguntas por plantilla
    generateLesson.ts
    validate.ts            # normalización y validación de respuestas escritas
    scoring.ts             # estrellas, XP
  store/
    useAppStore.ts         # progreso + ajustes (persist)
  components/
    Button.tsx, ProgressBar.tsx, FeedbackSheet.tsx, ElementTile.tsx,
    PeriodicGrid.tsx, TeachCard.tsx, Mascot.tsx, BottomNav.tsx, Confetti.tsx
    questions/
      MultipleChoice.tsx, TrueFalse.tsx, MatchPairs.tsx, BuildSymbol.tsx,
      TypeAnswer.tsx, LocateInTable.tsx
  screens/
    HomeScreen.tsx, LessonScreen.tsx, ResultScreen.tsx,
    TableScreen.tsx, SettingsScreen.tsx
  lib/
    sound.ts               # sonidos con Web Audio API (sin ficheros)
tests/ (o junto a engine/*.test.ts)
```

### Rutas

| Ruta | Pantalla |
|---|---|
| `/` | Inicio (mapa de niveles y lecciones) |
| `/lesson/:lessonId` | Lección (incluye tarjetas, preguntas y resultado como fases internas) |
| `/review` | Repasar fallos |
| `/table` | Tabla de referencia |
| `/settings` | Ajustes |

Barra inferior fija con 3 pestañas: **Aprender** (`/`), **Tabla** (`/table`), **Ajustes** (`/settings`). Se oculta dentro de una lección.

---

## 4. Modelo de datos

### 4.1 Tipos

```ts
export type Locale = "es" | "pt";
export type ElementType = "metal" | "nonmetal" | "metalloid" | "nobleGas";
export type Family =
  | "alkali" | "alkalineEarth" | "transition" | "boronGroup" | "carbonGroup"
  | "nitrogenGroup" | "oxygenGroup" | "halogen" | "nobleGas" | "hydrogen";
export type State = "solid" | "liquid" | "gas";

export interface ChemElement {
  z: number;
  symbol: string;
  group: number;      // 1-18
  period: number;     // 1-6
  type: ElementType;
  family: Family;
  state: State;       // a 25 °C
  latin?: string;     // solo si el símbolo no se deduce del nombre en español
  confusableWith: string[]; // símbolos
}
// Nombres, sinónimos y datos de tarjeta viven en i18n: elements.<Symbol>.name,
// elements.<Symbol>.synonyms (array), elements.<Symbol>.fact
```

```ts
export type QuestionType =
  | "multipleChoice" | "trueFalse" | "matchPairs"
  | "buildSymbol" | "typeSymbol" | "typeName" | "locateInTable";

export interface Lesson {
  id: string;              // "1.1"
  level: 1 | 2 | 3;
  titleKey: string;        // i18n
  newElements: string[];   // se enseñan con tarjetas
  reviewElements: string[];// se preguntan, no se enseñan
  questionCount: number;   // 10 (15 en el examen)
  templates: TemplateId[]; // plantillas generadas permitidas
  conceptIds: string[];    // preguntas de concepto que puede usar
  conceptRatio: number;    // 0.4 por defecto
}
```

```ts
interface BaseQuestion { id: string; type: QuestionType; prompt: string; explanation: string; elements: string[]; }
interface MultipleChoiceQ extends BaseQuestion { type: "multipleChoice"; options: string[]; answerIndex: number; }
interface TrueFalseQ     extends BaseQuestion { type: "trueFalse"; answer: boolean; }
interface MatchPairsQ    extends BaseQuestion { type: "matchPairs"; pairs: { symbol: string; name: string }[]; }
interface BuildSymbolQ   extends BaseQuestion { type: "buildSymbol"; tiles: string[]; answer: string; }
interface TypeSymbolQ    extends BaseQuestion { type: "typeSymbol"; answer: string; }
interface TypeNameQ      extends BaseQuestion { type: "typeName"; accepted: string[]; display: string; }
interface LocateQ        extends BaseQuestion { type: "locateInTable"; target: string; hidden: string[]; }
```

### 4.2 Los 31 elementos

Datos para `src/data/elements.ts` y para i18n. Tipo: M = metal, NM = no metal, SM = semimetal, GN = gas noble. Estado a 25 °C: S sólido, L líquido, G gas.

| Z | Símb. | Español (sinónimos) | pt-PT (sinónimos) | Gr. | Per. | Tipo | Familia | Est. | Latín | Confundible con |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | H | Hidrógeno | Hidrogénio | 1 | 1 | NM | hydrogen | G | – | He, Hg |
| 2 | He | Helio | Hélio | 18 | 1 | GN | nobleGas | G | – | H, Hg |
| 3 | Li | Litio | Lítio | 1 | 2 | M | alkali | S | – | Be, Na |
| 4 | Be | Berilio | Berílio | 2 | 2 | M | alkalineEarth | S | – | B, Br |
| 5 | B | Boro | Boro | 13 | 2 | SM | boronGroup | S | – | Be, Br |
| 6 | C | Carbono | Carbono | 14 | 2 | NM | carbonGroup | S | – | Ca, Cl, Cu |
| 7 | N | Nitrógeno | Azoto (Nitrogénio) | 15 | 2 | NM | nitrogenGroup | G | – | Na, Ne |
| 8 | O | Oxígeno | Oxigénio | 16 | 2 | NM | oxygenGroup | G | – | Au |
| 9 | F | Flúor | Flúor | 17 | 2 | NM | halogen | G | – | Fe |
| 10 | Ne | Neón | Néon | 18 | 2 | GN | nobleGas | G | – | N, Na |
| 11 | Na | Sodio | Sódio | 1 | 3 | M | alkali | S | natrium | S, N, Ne |
| 12 | Mg | Magnesio | Magnésio | 2 | 3 | M | alkalineEarth | S | – | Hg |
| 13 | Al | Aluminio | Alumínio | 13 | 3 | M | boronGroup | S | – | Ag, Ar |
| 14 | Si | Silicio | Silício | 14 | 3 | SM | carbonGroup | S | – | S, Na |
| 15 | P | Fósforo | Fósforo | 15 | 3 | NM | nitrogenGroup | S | – | K, Pb |
| 16 | S | Azufre | Enxofre | 16 | 3 | NM | oxygenGroup | S | sulphur | Si, Na |
| 17 | Cl | Cloro | Cloro | 17 | 3 | NM | halogen | G | – | C, Ca |
| 18 | Ar | Argón | Árgon | 18 | 3 | GN | nobleGas | G | – | Ag, Al |
| 19 | K | Potasio | Potássio | 1 | 4 | M | alkali | S | kalium | P, Kr, Ca |
| 20 | Ca | Calcio | Cálcio | 2 | 4 | M | alkalineEarth | S | – | C, K, Cl |
| 26 | Fe | Hierro | Ferro | 8 | 4 | M | transition | S | ferrum | F |
| 29 | Cu | Cobre | Cobre | 11 | 4 | M | transition | S | cuprum | C, Ca |
| 30 | Zn | Zinc (Cinc) | Zinco | 12 | 4 | M | transition | S | – | – |
| 35 | Br | Bromo | Bromo | 17 | 4 | NM | halogen | L | – | B, Be |
| 36 | Kr | Kriptón (Criptón) | Crípton (Kripton, Criptónio) | 18 | 4 | GN | nobleGas | G | – | K |
| 47 | Ag | Plata | Prata | 11 | 5 | M | transition | S | argentum | Au, Ar, Al |
| 53 | I | Yodo | Iodo | 17 | 5 | NM | halogen | S | – | – |
| 54 | Xe | Xenón | Xénon | 18 | 5 | GN | nobleGas | G | – | – |
| 79 | Au | Oro | Ouro | 11 | 6 | M | transition | S | aurum | Ag, O |
| 80 | Hg | Mercurio | Mercúrio | 12 | 6 | M | transition | L | hydrargyrum | H, He, Mg |
| 82 | Pb | Plomo | Chumbo | 14 | 6 | M | carbonGroup | S | plumbum | P |

Notas: en pt-PT el nombre principal del N es **Azoto** y se acepta "Nitrogénio". El campo `latin` solo se usa en elementos con "símbolo trampa". Para el S se muestra el dato "sulphur" solo en la explicación, no en la plantilla `latinOrigin`.

### 4.3 Dato de cada tarjeta (`elements.<X>.fact`, ES; traducir a pt-PT)

| Símb. | Dato |
|---|---|
| H | El elemento más ligero y abundante del universo. Las estrellas están hechas sobre todo de hidrógeno. |
| He | Es más ligero que el aire: por eso los globos con helio flotan. |
| Li | Se usa en las baterías de los móviles. |
| Be | Metal ligero y duro que se usa en piezas de satélites. |
| B | Está en el bórax, que se usa para hacer "slime". |
| C | Está en todos los seres vivos. El grafito del lápiz y el diamante son carbono. |
| N | Casi 4 de cada 5 partes del aire son nitrógeno. |
| O | Lo necesitamos para respirar. Forma parte del agua (H₂O). |
| F | Está en la pasta de dientes para proteger el esmalte. |
| Ne | Da luz roja-naranja en los letreros luminosos. |
| Na | Junto con el cloro forma la sal de cocina. Su símbolo viene del latín *natrium*. |
| Mg | Arde con una luz blanca muy brillante (bengalas y fuegos artificiales). |
| Al | Latas de refresco y papel de aluminio. Ligero y no se oxida fácilmente. |
| Si | Con él se fabrican los chips de ordenadores y móviles. Está en la arena. |
| P | Está en la tira rascadora de las cajas de cerillas y en tus huesos. |
| S | Sólido amarillo que huele a huevo podrido cuando forma compuestos. Del latín *sulphur*. |
| Cl | Se usa para desinfectar el agua de las piscinas. |
| Ar | Gas que se usa dentro de algunas bombillas. Es el tercer gas más abundante del aire. |
| K | Los plátanos tienen mucho potasio. Su símbolo viene del latín *kalium*. |
| Ca | Huesos, dientes y leche. Las conchas y la tiza contienen calcio. |
| Fe | Los imanes lo atraen. Con carbono forma el acero. Del latín *ferrum*. |
| Cu | Cables eléctricos de color rojizo. Del latín *cuprum*, por la isla de Chipre. |
| Zn | Recubre el hierro para que no se oxide (hierro galvanizado). |
| Br | Uno de los dos únicos elementos líquidos a temperatura ambiente. Es rojo oscuro. |
| Kr | Gas noble. ¡No confundir con la kryptonita de Superman, que es inventada! |
| Ag | Joyas y cubiertos. Del latín *argentum* (de ahí viene "Argentina"). |
| I | Se añade a la sal (sal yodada). El yodo de los botiquines desinfecta heridas. |
| Xe | Gas noble que da la luz azulada de algunos faros de coche. |
| Au | No se oxida y por eso brilla siempre. Del latín *aurum*. |
| Hg | El único metal líquido a temperatura ambiente. Del latín *hydrargyrum*, "plata líquida". |
| Pb | Metal pesado y tóxico. Del latín *plumbum* (de ahí "plomero/fontanero"). |

---

## 5. Tipos de pregunta (UI estilo Duolingo)

Flujo común: aparece la pregunta → el alumno interactúa → botón **Comprobar** (deshabilitado hasta que haya respuesta) → franja inferior **verde** ("¡Correcto!") o **roja** ("Respuesta correcta: …") con la explicación → botón **Continuar**. Enter = Comprobar/Continuar.

| Tipo | Interacción | Validación |
|---|---|---|
| `multipleChoice` | 4 botones grandes en columna (2x2 en pantallas ≥ sm). Excepción: `stateOf` tiene 3 opciones. | Índice correcto. |
| `trueFalse` | 2 botones: Verdadero / Falso. | Booleano. |
| `matchPairs` | 2 columnas (4 símbolos, 4 nombres, desordenadas). Se toca uno de cada lado; si casan, ambos se marcan en verde y se desactivan; si no, sacudida roja breve. No necesita "Comprobar": termina al casar los 4. | Correcta si 0 fallos; con fallos cuenta como incorrecta (pero se completa). |
| `buildSymbol` | Hueco de respuesta + fichas de letras. Fichas = letras del símbolo + sus variantes de mayúscula/minúscula + 1-2 letras al azar; máximo 6, sin duplicados exactos. Tocar ficha la mueve al hueco; tocar en el hueco la devuelve. | Coincidencia exacta (distingue mayúsculas). |
| `typeSymbol` | Input de texto (`autocapitalize="off"`, `autocomplete="off"`, `spellcheck=false`), máx. 3 caracteres. | Ver §7.3. |
| `typeName` | Input de texto. | Ver §7.3. |
| `locateInTable` | `PeriodicGrid` de 18 columnas x 6 periodos con números de grupo/periodo. Se muestran las casillas de los 31 elementos con su símbolo, excepto 4 casillas en blanco con "?": la del objetivo y 3 distractoras (preferentemente del mismo grupo o periodo). El alumno toca una de las casillas en blanco. | Casilla == objetivo. |

En móvil, `PeriodicGrid` debe caber a lo ancho (casillas de ~18-20 px con símbolo de 9-10 px, o scroll horizontal suave con la zona de la pregunta centrada). Columnas vacías del bloque de transición (3-7, 9-10) se dibujan estrechas y sin borde para ahorrar espacio.

---

## 6. Niveles, lecciones y banco de preguntas

### 6.1 Estructura

| Lección | Título (ES) | Nuevos (tarjetas) | Repaso | Nº preg. | Plantillas generadas |
|---|---|---|---|---|---|
| **Nivel 1 – Fácil: "Conoce los elementos"** (color verde) |
| 1.1 | ¿Qué es un elemento? | H, O, C, N | – | 10 | symbolToName, nameToSymbol, trueFalseSymbol, matchPairs |
| 1.2 | Las mayúsculas importan | He, Ne, Li, Mg | H, O, C, N | 10 | + buildSymbol |
| 1.3 | Metales que ya conoces | Fe, Cu, Ag, Au, Al | anteriores | 10 | symbolToName, nameToSymbol, trueFalseSymbol, matchPairs, buildSymbol |
| 1.4 | Repaso fácil | – | los 13 del nivel | 10 | idem |
| **Nivel 2 – Intermedio: "Los 20 primeros y los símbolos trampa"** (color ámbar) |
| 2.1 | El número atómico | Be, B, F | H…Ne | 10 | + zToElement, elementToZ, nextElement, typeSymbol |
| 2.2 | El periodo 3 | Na, Si, P, S, Cl, Ar | Mg, Al | 10 | + typeName |
| 2.3 | Símbolos que vienen del latín | K, Hg, Pb | Na, Fe, Cu, Ag, Au | 10 | + latinOrigin |
| 2.4 | Calcio, zinc y más metales | Ca, Zn | K, Hg, Pb, Fe, Cu | 10 | todas las del nivel 2 |
| 2.5 | Repaso intermedio | – | los 27 de niveles 1-2 | 10 | todas las del nivel 2 |
| **Nivel 3 – Difícil: "Ordena la tabla"** (color violeta) |
| 3.1 | Grupos y periodos | – | los 27 | 10 | groupOf, periodOf, locateInTable, typeSymbol |
| 3.2 | Alcalinos y alcalinotérreos | – | Li, Na, K, Be, Mg, Ca, H | 10 | familyOf, groupOf, locateInTable, typeName |
| 3.3 | Halógenos y gases nobles | Br, I, Kr, Xe | F, Cl, He, Ne, Ar | 10 | familyOf, nameToSymbol, typeSymbol, locateInTable |
| 3.4 | Metales, no metales y semimetales | – | los 31 | 10 | typeOf, stateOf, locateInTable |
| 3.5 | Examen final | – | los 31 | 15 | todas |

- Nivel 1: **no** se escribe con teclado (solo tocar).
- Las lecciones de repaso (1.4, 2.5) y el examen (3.5) no muestran tarjetas; su pool de conceptos incluye además los de todas las lecciones de su nivel (1.4, 2.5) o del nivel 3 entero (3.5).
- Lecciones sin elementos nuevos (3.1, 3.2, 3.4) muestran en su lugar **1 tarjeta de concepto** (ver §6.4).

### 6.2 Plantillas generadas (`engine/templates.ts`)

Los textos usan **comillas «» y nunca artículos** ("de «Plata»"), para evitar problemas de género en ES/PT.

| Id | Enunciado (ES) | Tipo | Notas |
|---|---|---|---|
| symbolToName | ¿Qué elemento es «{symbol}»? | MC | Opciones: nombres. |
| nameToSymbol | Elige el símbolo de «{name}» | MC | Opciones: símbolos. |
| trueFalseSymbol | «{symbol}» es el símbolo de «{name}» | TF | 50% verdadero; si es falso, el símbolo sale de `confusableWith`. |
| matchPairs | Une cada símbolo con su nombre | MP | 4 elementos de la lección (prioriza nuevos). Cuenta para los 4. |
| buildSymbol | Forma el símbolo de «{name}» | BS | Solo símbolos de 2 letras (los de 1 letra usan nameToSymbol). |
| typeSymbol | Escribe el símbolo de «{name}» | TS | |
| typeName | Escribe el nombre del elemento «{symbol}» | TN | |
| zToElement | ¿Qué elemento tiene Z = {z}? | MC | |
| elementToZ | ¿Qué número atómico (Z) tiene «{name}»? | MC | Opciones: z y 3 números cercanos distintos (±1, ±2, ±8) entre 1 y 82. |
| nextElement | ¿Qué elemento va justo después de «{name}» (Z = {z})? | MC | Solo si z+1 ≤ 20. |
| latinOrigin | El símbolo «{symbol}» viene del latín «{latin}». ¿Qué elemento es? | MC | Solo Na, K, Fe, Cu, Ag, Au, Hg, Pb. |
| groupOf | ¿En qué grupo está «{name}»? | MC | Opciones de {1,2,8,11,12,13,14,15,16,17,18}. |
| periodOf | ¿En qué periodo está «{name}»? | MC | Opciones de 1-6. |
| familyOf | ¿A qué familia pertenece «{name}»? | MC | Solo alkali, alkalineEarth, halogen, nobleGas. Opciones = esas 4 familias. |
| typeOf | ¿«{name}» es metal, no metal, semimetal o gas noble? | MC | 4 opciones fijas, en ese orden (no barajar). |
| stateOf | ¿En qué estado está «{name}» a temperatura ambiente? | MC | 3 opciones fijas: sólido, líquido, gas. |
| locateInTable | Toca la casilla de «{name}» | LT | |

**Explicación automática** de las plantillas (concatenar las partes que apliquen):
- Base: «{symbol}» es el símbolo de «{name}» (Z = {z}).
- Si tiene `latin`: Viene del latín «{latin}».
- Si el alumno eligió un confundible: ¡Ojo! «{wrongSymbol}» es «{wrongName}».
- groupOf/periodOf/locate: Está en el grupo {group}, periodo {period}.
- familyOf/typeOf/stateOf: frase con familia, tipo o estado.

### 6.3 Preguntas de concepto (`content/concepts.es.ts`)

Formato: `id` · tipo · enunciado · **respuesta correcta** · distractores · explicación. En MC la primera opción listada es la correcta: **el motor siempre baraja las opciones** (salvo typeOf/stateOf).

#### Lección 1.1 – ¿Qué es un elemento?
- `c1.1.1` MC · ¿Qué es un elemento químico? · **Una sustancia formada por átomos del mismo tipo** · Una mezcla de muchas sustancias / Un tipo de energía / Un ser vivo muy pequeño · Todos los átomos de un elemento son del mismo tipo. Por ejemplo, el oro solo tiene átomos de oro.
- `c1.1.2` MC · ¿Cuántos elementos químicos se conocen hoy? · **118** · 20 / 50 / 1000 · Se conocen 118, pero para empezar basta con aprender los más importantes.
- `c1.1.3` MC · El agua (H₂O) está formada por… · **Hidrógeno y oxígeno** · Helio y oxígeno / Hidrógeno y nitrógeno / Carbono y oxígeno · H es hidrógeno y O es oxígeno. El 2 indica que hay dos átomos de hidrógeno.
- `c1.1.4` TF · El oxígeno es el gas que necesitamos para respirar · **Verdadero** · Respiramos oxígeno (O) del aire.
- `c1.1.5` TF · El símbolo del nitrógeno es «Ni» · **Falso** · El nitrógeno es N. «Ni» es el níquel, otro elemento.
- `c1.1.6` MC · El grafito de tu lápiz y los diamantes están hechos del mismo elemento. ¿Cuál? · **Carbono** · Nitrógeno / Hidrógeno / Oxígeno · Grafito y diamante son carbono puro, ordenado de forma distinta.
- `c1.1.7` MC · El aire que respiramos es, sobre todo… · **Nitrógeno** · Oxígeno / Hidrógeno / Carbono · Casi el 78% del aire es nitrógeno y solo un 21% es oxígeno.
- `c1.1.8` TF · Cada elemento tiene un símbolo de una o dos letras · **Verdadero** · Por ejemplo, C (carbono) o He (helio).

#### Lección 1.2 – Las mayúsculas importan
- `c1.2.1` MC · ¿Cuál es la forma correcta de escribir el símbolo del helio? · **He** · HE / he / hE · La primera letra siempre en mayúscula y la segunda en minúscula.
- `c1.2.2` MC · En un símbolo de dos letras… · **La primera va en mayúscula y la segunda en minúscula** · Las dos van en mayúscula / Las dos van en minúscula / La primera en minúscula y la segunda en mayúscula · Así se escriben todos: He, Ne, Li, Mg…
- `c1.2.3` TF · «MG» es una forma correcta de escribir el magnesio · **Falso** · Se escribe Mg: la g va en minúscula.
- `c1.2.4` MC · Los globos que flotan en el aire se llenan de… · **Helio** · Oxígeno / Nitrógeno / Neón · El helio es más ligero que el aire y no arde.
- `c1.2.5` MC · Los letreros luminosos de luz roja-naranja contienen… · **Neón** · Helio / Litio / Magnesio · El neón brilla cuando pasa la electricidad.
- `c1.2.6` MC · Las baterías de los móviles llevan… · **Litio** · Magnesio / Neón / Helio · Las baterías de iones de litio son ligeras y recargables.
- `c1.2.7` TF · «Co» y «CO» significan lo mismo · **Falso** · Co es el cobalto (un elemento). CO es un compuesto de carbono y oxígeno. ¡Una mayúscula lo cambia todo!
- `c1.2.8` MC · ¿Qué símbolo está mal escrito? · **nE** · Li / Mg / He · El neón se escribe Ne.

#### Lección 1.3 – Metales que ya conoces
- `c1.3.1` MC · La medalla del primer puesto es de oro. Su símbolo es… · **Au** · Ag / Or / O · Viene del latín *aurum*. Ag es la plata y O el oxígeno.
- `c1.3.2` MC · Los cables eléctricos de casa suelen ser de… · **Cobre** · Hierro / Oro / Aluminio · El cobre conduce muy bien la electricidad y es barato.
- `c1.3.3` MC · Las latas de refresco y el papel "de plata" de la cocina son de… · **Aluminio** · Plata / Hierro / Cobre · Aunque lo llamemos "papel de plata", es aluminio.
- `c1.3.4` MC · Un imán atrae los clips porque están hechos de… · **Hierro** · Cobre / Aluminio / Oro · Los clips son de acero, que es casi todo hierro.
- `c1.3.5` TF · El símbolo de la plata es «Pl» · **Falso** · Es Ag, del latín *argentum*.
- `c1.3.6` MC · ¿Cuál de estos NO es un metal? · **Oxígeno** · Hierro / Cobre / Aluminio · El oxígeno es un gas y no es un metal.
- `c1.3.7` TF · El oxígeno y el oro tienen el mismo símbolo · **Falso** · Oxígeno es O y oro es Au.
- `c1.3.8` MC · El hierro que se deja a la lluvia se cubre de una capa marrón. ¿Qué es? · **Óxido (herrumbre)** · Oro / Cobre / Sal · El hierro reacciona con el oxígeno y el agua y se oxida.

#### Lección 1.4 – Repaso fácil (además del pool de 1.1-1.3)
- `c1.4.1` MC · ¿Qué símbolo tiene una sola letra? · **C** · Cu / He / Ne · C es el carbono.
- `c1.4.2` TF · Todos los metales son de color gris · **Falso** · El oro es amarillo y el cobre es rojizo.

#### Lección 2.1 – El número atómico
- `c2.1.1` MC · ¿Qué indica el número atómico (Z)? · **El número de protones del núcleo** · El número de átomos / La masa del elemento / El año en que se descubrió · Cada elemento tiene su propio número de protones.
- `c2.1.2` MC · ¿Qué elemento tiene Z = 1? · **Hidrógeno** · Helio / Litio / Oxígeno · El hidrógeno es el primero de la tabla: tiene 1 protón.
- `c2.1.3` TF · Los elementos de la tabla periódica están ordenados por su número atómico · **Verdadero** · Van de menor a mayor Z: H (1), He (2), Li (3)…
- `c2.1.4` MC · Un átomo de carbono tiene 6 protones. ¿Cuál es su Z? · **6** · 12 / 3 / 8 · Z = número de protones.
- `c2.1.5` MC · ¿Qué elemento va justo después del carbono? · **Nitrógeno** · Oxígeno / Boro / Neón · C tiene Z = 6 y N tiene Z = 7.
- `c2.1.6` MC · ¿Cuál es el símbolo del flúor? · **F** · Fl / Fu / Fr · Solo una letra: F. (Fr es el francio.)
- `c2.1.7` TF · Dos elementos distintos pueden tener el mismo número atómico · **Falso** · El Z es como el DNI del elemento: no se repite.
- `c2.1.8` MC · Boro y berilio empiezan por B. ¿Cuál es el símbolo del berilio? · **Be** · B / Br / Bi · El boro es B y el berilio es Be.

#### Lección 2.2 – El periodo 3
- `c2.2.1` MC · ¿Cuál es el símbolo del azufre? · **S** · Si / Az / Na · Viene del latín *sulphur*. Si es el silicio.
- `c2.2.2` MC · Los chips de los ordenadores se fabrican con… · **Silicio** · Azufre / Sodio / Cloro · Por eso a una zona de California se le llama Silicon Valley.
- `c2.2.3` MC · La sal de cocina es cloruro de sodio. ¿Qué elementos tiene? · **Na y Cl** · S y Cl / So y Cl / Na y C · Na es el sodio y Cl el cloro.
- `c2.2.4` MC · ¿Qué elemento se usa para desinfectar el agua de las piscinas? · **Cloro** · Argón / Fósforo / Magnesio · Ese "olor a piscina" es por el cloro.
- `c2.2.5` TF · «Ar» es el símbolo de la plata · **Falso** · Ar es el argón; la plata es Ag.
- `c2.2.6` MC · La tira rascadora de las cajas de cerillas contiene… · **Fósforo** · Sodio / Argón / Aluminio · Al rozar, el fósforo rojo ayuda a encender la cerilla.
- `c2.2.7` MC · ¿Cuántos elementos hay en el periodo 3? · **8** · 2 / 18 / 10 · Del sodio (Na) al argón (Ar).
- `c2.2.8` TF · El argón es un gas que se usa dentro de algunas bombillas · **Verdadero** · Como casi no reacciona, protege el filamento.

#### Lección 2.3 – Símbolos que vienen del latín
- `c2.3.1` MC · ¿Por qué el símbolo del sodio es Na? · **Viene de su nombre en latín, *natrium*** · Es una abreviatura de "nada" / Se eligió al azar / Viene de "sal natural" en inglés · Muchos símbolos vienen del latín.
- `c2.3.2` MC · ¿Qué elemento es K? · **Potasio** · Kriptón / Calcio / Fósforo · Del latín *kalium*. El kriptón es Kr.
- `c2.3.3` MC · ¿Qué elemento es P? · **Fósforo** · Potasio / Plomo / Plata · P = fósforo. El potasio es K.
- `c2.3.4` MC · ¿Cuál es el símbolo del plomo? · **Pb** · Pl / Po / P · Del latín *plumbum*. De ahí viene la palabra "plomero".
- `c2.3.5` MC · Hg viene de *hydrargyrum*, que significa "plata líquida". ¿Qué elemento es? · **Mercurio** · Plata / Hierro / Helio · Es un metal plateado y líquido.
- `c2.3.6` TF · El símbolo del hierro, Fe, viene del latín *ferrum* · **Verdadero** · Como en "ferrocarril" o "ferretería".
- `c2.3.7` MC · ¿Qué pareja es correcta? · **Ag – plata** · Ag – oro / Au – plata / Pt – plata · Ag de *argentum* (plata) y Au de *aurum* (oro).
- `c2.3.8` TF · El mercurio es un metal líquido a temperatura ambiente · **Verdadero** · Es el único metal así.
- `c2.3.9` MC · Cu viene de *cuprum*, porque los romanos sacaban este metal de la isla de… · **Chipre** · Creta / Sicilia / Cerdeña · *Cyprus* (Chipre) tenía grandes minas de cobre.

#### Lección 2.4 – Calcio, zinc y más metales
- `c2.4.1` MC · La leche y los huesos son ricos en… · **Calcio** · Potasio / Zinc / Plomo · El calcio fortalece huesos y dientes.
- `c2.4.2` MC · El plátano es famoso por tener mucho… · **Potasio** · Calcio / Zinc / Mercurio · El potasio (K) ayuda a que los músculos funcionen bien.
- `c2.4.3` MC · ¿Cuál es el símbolo del calcio? · **Ca** · C / Cl / K · C es el carbono, Cl el cloro y K el potasio.
- `c2.4.4` TF · El símbolo del zinc es Zn · **Verdadero** · Se puede escribir "zinc" o "cinc".
- `c2.4.5` MC · Para que el hierro no se oxide, se recubre con una capa de… · **Zinc** · Calcio / Potasio / Sodio · Es el hierro galvanizado de vallas y farolas.
- `c2.4.6` TF · El plomo se usaba en tuberías, pero hoy se evita porque es tóxico · **Verdadero** · El plomo es perjudicial para la salud.
- `c2.4.7` MC · ¿Qué número atómico tiene el calcio? · **20** · 19 / 12 / 2 · El calcio cierra los 20 primeros elementos.
- `c2.4.8` MC · ¿Cuál es el único metal líquido a temperatura ambiente? · **Mercurio** · Plomo / Zinc / Sodio · Antes se usaba en termómetros; hoy se evita por ser tóxico.

#### Lección 2.5 – Repaso intermedio (además del pool de 2.1-2.4)
- `c2.5.1` MC · ¿Qué elemento tiene Z = 11? · **Sodio** · Magnesio / Neón / Silicio · Na, Z = 11, abre el periodo 3.
- `c2.5.2` TF · «S» es el símbolo del sodio · **Falso** · S es el azufre; el sodio es Na.

#### Lección 3.1 – Grupos y periodos
- `c3.1.1` MC · En la tabla periódica, las columnas se llaman… · **Grupos** · Periodos / Filas / Niveles · Columnas = grupos; filas = periodos.
- `c3.1.2` MC · ¿Cuántos grupos tiene la tabla periódica? · **18** · 7 / 8 / 118 · Del grupo 1 (izquierda) al 18 (derecha).
- `c3.1.3` MC · ¿Cuántos periodos tiene la tabla periódica? · **7** · 18 / 8 / 10 · Son las 7 filas horizontales.
- `c3.1.4` TF · Los elementos de un mismo grupo tienen propiedades parecidas · **Verdadero** · Por eso a los grupos también se les llama familias.
- `c3.1.5` MC · ¿En qué periodo está el sodio (Na)? · **3** · 1 / 2 / 11 · Na abre la tercera fila. 11 es su Z, no su periodo.
- `c3.1.6` MC · ¿En qué grupo está el oxígeno (O)? · **16** · 2 / 8 / 6 · Su Z es 8, pero está en la columna 16.
- `c3.1.7` MC · ¿Qué elemento está en el grupo 1 y el periodo 4? · **Potasio** · Sodio / Calcio / Litio · K está debajo del sodio.
- `c3.1.8` TF · El periodo de un elemento indica cuántas capas de electrones tiene · **Verdadero** · El Na está en el periodo 3: tiene 3 capas.

#### Lección 3.2 – Alcalinos y alcalinotérreos
- `c3.2.1` MC · ¿Cómo se llaman los metales del grupo 1? · **Alcalinos** · Alcalinotérreos / Halógenos / Gases nobles · Li, Na, K… son metales alcalinos.
- `c3.2.2` MC · ¿Cómo se llaman los metales del grupo 2? · **Alcalinotérreos** · Alcalinos / Halógenos / Gases nobles · Be, Mg, Ca… son alcalinotérreos.
- `c3.2.3` TF · El hidrógeno es un metal alcalino · **Falso** · Está en el grupo 1, pero es un gas y no es metal.
- `c3.2.4` MC · ¿Qué pasa si echas un trocito de sodio al agua? · **Reacciona con fuerza, burbujea y puede arder** · No pasa nada / Se convierte en oro / El agua se congela · Los alcalinos son muy reactivos. ¡No lo hagas en casa!
- `c3.2.5` MC · ¿Cuál de estos NO es un metal alcalino? · **Calcio** · Litio / Sodio / Potasio · El calcio está en el grupo 2: es alcalinotérreo.
- `c3.2.6` MC · ¿Cuál de estos es un alcalinotérreo? · **Magnesio** · Sodio / Aluminio / Potasio · El magnesio está en el grupo 2.
- `c3.2.7` TF · Los metales alcalinos se guardan en aceite para que no reaccionen con el aire · **Verdadero** · Reaccionan con el oxígeno y la humedad del aire.
- `c3.2.8` MC · Las bengalas de luz blanca muy brillante llevan… · **Magnesio** · Helio / Cloro / Potasio · El magnesio arde con una luz blanca intensa.

#### Lección 3.3 – Halógenos y gases nobles
- `c3.3.1` MC · ¿Cómo se llaman los elementos del grupo 17? · **Halógenos** · Gases nobles / Alcalinos / Alcalinotérreos · F, Cl, Br, I son halógenos.
- `c3.3.2` MC · ¿Cómo se llaman los elementos del grupo 18? · **Gases nobles** · Halógenos / Alcalinos / Semimetales · He, Ne, Ar, Kr, Xe son gases nobles.
- `c3.3.3` TF · Los gases nobles casi no reaccionan con otros elementos · **Verdadero** · Por eso se llaman "nobles": no se mezclan con los demás.
- `c3.3.4` MC · ¿Cuál es el símbolo del yodo? · **I** · Y / Yo / Io · Una sola letra: I.
- `c3.3.5` MC · ¿Qué halógeno es líquido a temperatura ambiente? · **Bromo** · Cloro / Flúor / Yodo · F y Cl son gases, Br es líquido y I es sólido.
- `c3.3.6` MC · ¿Cuál es el símbolo del kriptón? · **Kr** · K / Kp / Cr · K es el potasio y Cr el cromo.
- `c3.3.7` TF · La sal yodada lleva yodo, que necesita la glándula tiroides · **Verdadero** · Por eso se añade yodo a la sal.
- `c3.3.8` MC · ¿Cuál de estos NO es un gas noble? · **Cloro** · Neón / Argón / Xenón · El cloro es un halógeno (grupo 17).
- `c3.3.9` MC · "Halógeno" significa "formador de…" · **Sales** · Gases / Metales / Agua · Como el cloro, que forma la sal de cocina con el sodio.

#### Lección 3.4 – Metales, no metales y semimetales
- `c3.4.1` MC · ¿Dónde están los metales en la tabla periódica? · **A la izquierda y en el centro** · A la derecha / Solo en la primera fila / Solo en la última columna · Los no metales están a la derecha.
- `c3.4.2` TF · La mayoría de los elementos son metales · **Verdadero** · Más de tres cuartas partes de la tabla son metales.
- `c3.4.3` MC · ¿Cuál de estos es un semimetal? · **Silicio** · Sodio / Azufre / Argón · Los semimetales (como B y Si) están entre los metales y los no metales.
- `c3.4.4` MC · ¿Qué propiedad tienen casi todos los metales? · **Conducen bien la electricidad** · Son gases / Son transparentes / Se rompen como el cristal · Por eso los cables son de metal.
- `c3.4.5` MC · ¿Cuál de estos es un gas a temperatura ambiente? · **Nitrógeno** · Carbono / Azufre / Hierro · H, N, O, F, Cl y los gases nobles son gases.
- `c3.4.6` MC · ¿Qué dos elementos que estudias son líquidos a temperatura ambiente? · **Mercurio y bromo** · Agua y aceite / Hierro y cobre / Oxígeno y nitrógeno · El agua y el aceite son líquidos, pero no son elementos.
- `c3.4.7` TF · El azufre es un metal · **Falso** · Es un no metal sólido de color amarillo.
- `c3.4.8` MC · ¿Cuál de estos es un no metal? · **Carbono** · Aluminio / Calcio / Plomo · Los demás son metales.

#### Lección 3.5 – Examen final (además del pool de 3.1-3.4)
- `c3.5.1` MC · Un elemento está en el grupo 18. Seguro que es… · **Un gas noble** · Un metal / Un halógeno / Un semimetal · El grupo 18 es el de los gases nobles.
- `c3.5.2` TF · El potasio y el sodio están en el mismo grupo, por eso se parecen · **Verdadero** · Los dos son metales alcalinos del grupo 1.

### 6.4 Tarjetas de concepto (lecciones sin elementos nuevos)

- **3.1**: "Las columnas son **grupos** (18) y las filas son **periodos** (7). Los elementos de un mismo grupo se parecen." Con `PeriodicGrid` resaltando una columna y una fila.
- **3.2**: "Grupo 1: **alcalinos** (Li, Na, K). Grupo 2: **alcalinotérreos** (Be, Mg, Ca). El H está en el grupo 1, pero no es metal."
- **3.4**: "**Metales** a la izquierda y en el centro, **no metales** a la derecha, **semimetales** (B, Si) en la frontera y **gases nobles** en la última columna." Con la tabla coloreada por tipo.

### 6.5 Traducción a pt-PT

- `concepts.pt.ts` debe tener **exactamente los mismos ids, el mismo tipo, el mismo número de opciones y la misma respuesta** que `concepts.es.ts`. Un test lo comprueba.
- Tratamiento de **tu** (pt-PT informal): "Escreve", "Toca", "Escolhe".
- Ortografía del Acordo Ortográfico de 1990. Glosario obligatorio:

| ES | pt-PT |
|---|---|
| número atómico | número atómico |
| protones / electrones | protões / eletrões |
| grupo / periodo | grupo / período |
| metales alcalinos | metais alcalinos |
| alcalinotérreos | metais alcalinoterrosos |
| halógenos | halogéneos |
| gases nobles | gases nobres |
| semimetales | semimetais |
| no metales | não metais |
| temperatura ambiente | temperatura ambiente |
| sal de cocina | sal de cozinha |
| papel de aluminio | papel de alumínio (prata) |
| cerillas | fósforos |
| plátano | banana |
| piscina | piscina |

Ajustes de contenido para pt-PT:
- `c1.1.5`: en pt-PT el nitrógeno se llama "azoto". El enunciado será: «O símbolo do azoto é "Ni"».
- `c2.3.4`: la explicación "plomero" se cambia por "Em latim, *plumbum*. Daí vem a palavra 'canalizador' em inglês: *plumber*".
- `c2.2.6`: "A lixa das caixas de fósforos contém…", respuesta **Fósforo**. En la explicación se aclara que en portugués "fósforo" también es el nombre de la cerilla.
- `c2.3.1` ("¿Por qué el sodio es Na?"), `c2.3.2` y `c2.3.3` se mantienen: en portugués Sódio/Potássio/Fósforo también son "trampas".

### 6.6 Textos de la interfaz (claves mínimas de `es.json` / `pt.json`)

| Clave | ES | pt-PT |
|---|---|---|
| nav.learn | Aprender | Aprender |
| nav.table | Tabla | Tabela |
| nav.settings | Ajustes | Definições |
| level.1 / 2 / 3 | Fácil / Intermedio / Difícil | Fácil / Intermédio / Difícil |
| lesson.start | Empezar | Começar |
| lesson.check | Comprobar | Verificar |
| lesson.continue | Continuar | Continuar |
| lesson.exit | Salir | Sair |
| lesson.exitConfirm | ¿Seguro que quieres salir? Perderás el progreso de esta lección. | Tens a certeza de que queres sair? Vais perder o progresso desta lição. |
| feedback.correct | ¡Correcto! | Correto! |
| feedback.wrong | Respuesta correcta: | Resposta correta: |
| feedback.almost | ¡Casi! | Quase! |
| feedback.caseHint | Recuerda: la primera letra en mayúscula y la segunda en minúscula. | Lembra-te: a primeira letra em maiúscula e a segunda em minúscula. |
| feedback.accentHint | Se escribe «{correct}». | Escreve-se «{correct}». |
| tf.true / tf.false | Verdadero / Falso | Verdadeiro / Falso |
| input.placeholder | Escribe aquí | Escreve aqui |
| result.title | ¡Lección completada! | Lição concluída! |
| result.accuracy | Aciertos | Acertos |
| review.title | Repasar fallos | Rever erros |
| teach.next | Siguiente | Seguinte |
| teach.gotIt | ¡Entendido! | Percebi! |
| settings.language | Idioma | Idioma |
| settings.sound | Sonido | Som |
| settings.reset | Borrar progreso | Apagar progresso |
| settings.resetConfirm | Se borrarán tus estrellas y tu racha. ¿Continuar? | As tuas estrelas e a tua sequência vão ser apagadas. Continuar? |
| home.streak | {n} días seguidos | {n} dias seguidos |
| type.metal / nonmetal / metalloid / nobleGas | Metal / No metal / Semimetal / Gas noble | Metal / Não metal / Semimetal / Gás nobre |
| state.solid / liquid / gas | Sólido / Líquido / Gas | Sólido / Líquido / Gás |
| family.alkali / alkalineEarth / halogen / nobleGas | Alcalino / Alcalinotérreo / Halógeno / Gas noble | Alcalino / Alcalinoterroso / Halogéneo / Gás nobre |

Títulos de lecciones y niveles en pt-PT: "Conhece os elementos", "Os primeiros 20 e os símbolos armadilha", "Organiza a tabela"; "O que é um elemento?", "As maiúsculas importam", "Metais que já conheces", "Revisão fácil", "O número atómico", "O período 3", "Símbolos que vêm do latim", "Cálcio, zinco e mais metais", "Revisão intermédia", "Grupos e períodos", "Alcalinos e alcalinoterrosos", "Halogéneos e gases nobres", "Metais, não metais e semimetais", "Exame final".

---

## 7. Motor de lecciones

### 7.1 `generateLesson(lesson, locale, rng)`

1. `conceptCount = round(questionCount * conceptRatio)`. Se toman al azar, sin repetir, de `lesson.conceptIds` (más el pool heredado en repasos/examen).
2. `generatedCount = questionCount - conceptCount`. Se crea una lista de **slots de elemento**: cada `newElement` aparece 2 veces; el resto se rellena con `reviewElements` al azar, priorizando los de la lista de fallos del store. Si no hay `newElements`, se reparte entre `reviewElements` sin repetir hasta agotarlos.
3. Para cada slot se elige una plantilla de `lesson.templates` compatible con el elemento (p. ej. `buildSymbol` solo con 2 letras, `latinOrigin` solo con `latin`, `familyOf` solo con familias válidas). Se evita repetir la misma pareja (elemento, plantilla) en una lección. Como máximo 1 `matchPairs` por lección (2 en el examen).
4. Se barajan las preguntas con estas restricciones: no más de **2 del mismo tipo seguidas**; la **primera** es siempre MC o TF; en el nivel 2 las preguntas de escribir no van en las 2 primeras posiciones.
5. Se barajan las opciones de cada MC (salvo typeOf/stateOf) y se recalcula `answerIndex`.
6. Las preguntas tienen ids deterministas (`{lessonId}:{template}:{symbol}` o el id del concepto).

### 7.2 Distractores (`distractors.ts`)

Orden de prioridad para elegir 3 distractores de un elemento: (1) `confusableWith` que estén en el conjunto ya visto por el alumno (lección actual + anteriores); (2) otros elementos de la lección actual; (3) elementos de lecciones anteriores; (4) cualquiera de los 31. Nunca repetir ni incluir la respuesta. En el nivel 1, solo elementos del nivel 1.

### 7.3 Validación de respuestas escritas (`validate.ts`)

```ts
const normalize = (s: string) =>
  s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim().replace(/\s+/g, " ");
```

- **typeSymbol**: `input.trim() === symbol` → `correct`. Si `input.trim().toLowerCase() === symbol.toLowerCase()` → `almost` (cuenta como **fallo**, muestra `feedback.almost` + `feedback.caseHint`). Si no → `wrong`.
- **typeName**: si `input.trim()` coincide exactamente (ignorando mayúsculas) con el nombre o un sinónimo → `correct`. Si coincide tras `normalize` → `correct` pero se muestra `feedback.accentHint` con la grafía correcta. Si no → `wrong`.
- Resultado: `"correct" | "almost" | "wrong"`.

### 7.4 Flujo de una lección

```mermaid
flowchart TD
  start[Abrir leccion] --> cards{"Hay elementos nuevos?"}
  cards -->|si| teach[Tarjetas de ensenanza]
  cards -->|no| conceptCard["Tarjeta de concepto (solo 3.1, 3.2, 3.4)"]
  teach --> questions[Preguntas]
  conceptCard --> questions
  questions --> failed{"Quedan preguntas falladas?"}
  failed -->|si| retry["Repetir falladas al final (1 vez cada una)"]
  retry --> result[Resultado]
  failed -->|no| result
  result --> save["Guardar estrellas, XP, racha, fallos"]
```

- La barra de progreso avanza solo con aciertos (las preguntas repetidas se añaden al total).
- Una pregunta repetida que se vuelve a fallar no se repite otra vez; su elemento queda en la lista de fallos.
- Si el alumno sale a mitad de la lección no se guarda nada (con confirmación).

### 7.5 Puntuación (`scoring.ts`)

- `accuracy = aciertos a la primera / preguntas originales`.
- Estrellas: **3** si accuracy ≥ 0.9; **2** si ≥ 0.7; **1** en otro caso. Se guarda el máximo histórico por lección.
- XP: 10 por acierto a la primera + 5 por acierto en la repetición + 20 por completar la lección.
- Racha: días consecutivos (fecha local, `YYYY-MM-DD`) con al menos una lección completada.
- Lista de fallos (`weakElements`): se añade el elemento de cada pregunta fallada (en las de concepto, sus `elements`, si tiene). Un elemento sale de la lista tras 2 aciertos en el modo "Repasar fallos".

### 7.6 Repasar fallos (`/review`)

Visible en Inicio cuando hay ≥ 3 elementos en `weakElements`. Genera 8 preguntas solo con plantillas, usando las plantillas de los niveles desbloqueados, sobre los elementos de la lista. Da XP pero no estrellas.

### 7.7 Desbloqueo

- La lección 1.1 está desbloqueada desde el principio.
- Completar una lección (con cualquier número de estrellas) desbloquea la siguiente en orden (1.4 → 2.1, 2.5 → 3.1).
- Se pueden repetir las lecciones completadas.

### 7.8 Store (`useAppStore`, clave localStorage `tabla-periodica:v1`)

```ts
interface AppState {
  locale: Locale;                          // por defecto: "pt" si navigator.language empieza por "pt", si no "es"
  soundOn: boolean;                        // true
  progress: Record<string, { stars: 1|2|3; completedAt: string }>;
  xp: number;
  streak: { count: number; lastDay: string | null };
  weakElements: Record<string, number>;    // símbolo → aciertos pendientes (0..2)
  setLocale(l: Locale): void;
  toggleSound(): void;
  completeLesson(id: string, stars: 1|2|3, xpGained: number, failed: string[]): void;
  resetProgress(): void;
}
```

Incluir `version: 1` en `persist` para futuras migraciones. Al cambiar `locale` se llama a `i18n.changeLanguage` y se actualiza `document.documentElement.lang` (`es` o `pt-PT`).

---

## 8. Pantallas

### Inicio (`/`)
- Cabecera: saludo corto, XP total y racha (icono de llama).
- Camino vertical de lecciones agrupadas por nivel (encabezado de nivel con su color). Cada lección es un botón circular grande con su número, estado (bloqueada en gris con candado, disponible con el color del nivel y una animación suave de "pulso", completada con sus estrellas debajo) y su título.
- Al tocar una lección disponible se abre una tarjeta inferior con el título, los elementos nuevos (fichas pequeñas) y el botón **Empezar**.
- Botón "Repasar fallos" si aplica.

### Lección (`/lesson/:id`)
- Arriba: botón X (salir con confirmación) y barra de progreso animada.
- Centro: tarjeta de enseñanza o pregunta.
- Abajo: botón principal fijo (Comprobar / Continuar) y `FeedbackSheet`, que sube desde abajo.
- **Tarjeta de enseñanza**: `ElementTile` grande (Z arriba a la izquierda, símbolo enorme, nombre debajo, coloreado por tipo), dato curioso y, si aplica, el origen latino. Botones "Siguiente" / "¡Entendido!".

### Resultado (fase final de la lección)
- Mascota, título, estrellas que aparecen una a una, % de aciertos, XP ganados, botones **Continuar** (a Inicio) y **Repetir**. Confeti sencillo si hay 3 estrellas.

### Tabla (`/table`)
- `PeriodicGrid` con los 31 elementos coloreados por tipo, leyenda de colores y números de grupo/periodo. Los elementos de lecciones aún no desbloqueadas se ven atenuados.
- Al tocar un elemento se abre una ficha modal con: Z, símbolo, nombre, grupo, periodo, tipo, familia, estado y dato.

### Ajustes (`/settings`)
- **Idioma**: control segmentado `Español` / `Português` (los nombres de idioma siempre se muestran en su propio idioma). El cambio es inmediato.
- **Sonido**: interruptor.
- **Borrar progreso**: botón rojo secundario con confirmación.
- Pie: versión de la app ("v1.0").

---

## 9. Diseño visual

Minimalista, claro, mucho espacio en blanco, una sola acción principal por pantalla.

### Tokens (`src/index.css`)

```css
@import "tailwindcss";

@theme {
  --font-sans: "Nunito", ui-sans-serif, system-ui, sans-serif;

  --color-ink: #1f2937;
  --color-muted: #6b7280;
  --color-surface: #ffffff;
  --color-bg: #f8fafc;

  --color-easy: #22c55e;
  --color-medium: #f59e0b;
  --color-hard: #8b5cf6;

  --color-correct: #16a34a;
  --color-correct-soft: #dcfce7;
  --color-wrong: #e11d48;
  --color-wrong-soft: #ffe4e6;

  --color-metal: #bfdbfe;
  --color-nonmetal: #fef08a;
  --color-metalloid: #fed7aa;
  --color-noble: #e9d5ff;
}
```

- Botones: altura mínima de 48 px, `rounded-2xl`, borde inferior de 4 px algo más oscuro que da efecto "pulsable" (estilo Duolingo, pero plano). Texto en `font-extrabold`.
- Tipografía: Nunito; enunciados con `text-xl`/`text-2xl` y peso 800; cuerpo con `text-base`.
- Mobile-first: contenido centrado con `max-w-md` en escritorio.
- **Mascota "Ato"**: SVG simple (un núcleo circular con ojos y dos órbitas elípticas). Aparece en Inicio (vacío), Resultado y en la franja de feedback (contenta/pensativa). Sin ilustraciones complejas.
- Iconos: SVG inline mínimos (candado, estrella, llama, X, altavoz). Sin librería de iconos.

### Animaciones (Motion)

| Elemento | Animación |
|---|---|
| Botones | `whileTap={{ scale: 0.96 }}` |
| Cambio de pregunta | `AnimatePresence` con `mode="wait"`: sale hacia la izquierda y entra desde la derecha (x ±40, opacity). |
| Fallo | sacudida horizontal de la opción elegida (`x: [0,-8,8,-6,6,0]`, 0.35 s). |
| Acierto | opción elegida `scale: [1,1.06,1]`. |
| FeedbackSheet | sube con `y: "100%" → 0` (spring). |
| Barra de progreso | `animate={{ width }}` con spring. |
| Estrellas del resultado | aparecen escalonadas (`delay: i * 0.25`), con rotación ligera. |
| Confeti | ~24 círculos/cuadrados de colores con `motion.div` (sin librería), duración 1.5 s. |
| Lección disponible | pulso suave en bucle (`scale: [1,1.05,1]`, 2 s). |

Respetar `useReducedMotion()`: con movimiento reducido solo se usan transiciones de opacidad y no hay confeti, sacudida ni pulso.

### Sonido (`lib/sound.ts`)

Dos sonidos sintetizados con Web Audio API (sin ficheros): acierto (dos notas ascendentes, ~150 ms) y fallo (nota grave corta). Solo si `soundOn`. El `AudioContext` se crea en el primer gesto del usuario.

### Accesibilidad

- Contraste AA en textos (las fichas pastel usan texto `ink`).
- Uso con teclado: opciones navegables con Tab, teclas 1-4 para elegir opción en MC y Enter para Comprobar/Continuar.
- `aria-live="polite"` en la franja de feedback.
- El color nunca es la única señal: además se usan iconos ✓/✗ en el feedback.
- `lang` del documento sincronizado con el idioma.

---

## 10. Tests (Vitest)

Mínimos obligatorios:
1. `elements.test.ts`: hay 31 elementos, Z únicos, símbolos únicos, todos los `confusableWith` existen, cada símbolo tiene `name` y `fact` en `es` y `pt`.
2. `concepts.test.ts`: `concepts.es` y `concepts.pt` tienen los mismos ids, tipos, número de opciones y respuestas; todo `conceptIds` de `lessons.ts` existe.
3. `generateLesson.test.ts` (con rng con semilla, para las 14 lecciones): devuelve `questionCount` preguntas; cada `newElement` aparece ≥ 2 veces; no hay más de 2 tipos iguales seguidos; las MC tienen 4 opciones únicas (3 en stateOf) con la respuesta incluida; el nivel 1 no tiene `typeSymbol`/`typeName`.
4. `validate.test.ts`: "Na" → correct, "na"/"NA" → almost, "N" → wrong; "fosforo" → correct con aviso de tilde; "cinc" y "zinc" → correct; en pt "nitrogénio" y "azoto" → correct.
5. `scoring.test.ts`: límites de estrellas (0.9, 0.7) y cálculo de racha (día consecutivo, mismo día, salto de días).

---

## 11. Despliegue (VPS con Docker y nginx)

### `Dockerfile`

```dockerfile
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK CMD wget -qO- http://localhost/ >/dev/null || exit 1
```

### `nginx.conf` (dentro del contenedor)

```nginx
server {
  listen 80;
  server_name _;
  root /usr/share/nginx/html;
  index index.html;

  gzip on;
  gzip_types text/plain text/css application/javascript application/json image/svg+xml;
  gzip_min_length 1024;

  add_header X-Content-Type-Options nosniff always;
  add_header Referrer-Policy strict-origin-when-cross-origin always;
  add_header X-Frame-Options SAMEORIGIN always;

  location /assets/ {
    expires 1y;
    add_header Cache-Control "public, immutable";
    try_files $uri =404;
  }

  location = /index.html {
    add_header Cache-Control "no-cache";
  }

  location / {
    try_files $uri $uri/ /index.html;
  }
}
```

### `docker-compose.yml`

```yaml
services:
  web:
    build: .
    image: tabla-periodica:latest
    container_name: tabla-periodica
    restart: unless-stopped
    ports:
      - "127.0.0.1:8080:80"
```

El puerto se publica solo en `127.0.0.1` porque en el VPS el **nginx del host** hace de proxy inverso y termina el HTTPS. Si no hay nginx en el host, cambiar a `"80:80"`.

### `.dockerignore`

```
node_modules
dist
.git
.cursor
.claude
*.md
```

### nginx del host (ejemplo, `/etc/nginx/sites-available/tabla-periodica`)

```nginx
server {
  server_name tabla.ejemplo.com;
  location / {
    proxy_pass http://127.0.0.1:8080;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

HTTPS: `sudo certbot --nginx -d tabla.ejemplo.com`.

### Pasos en el VPS

```bash
git clone <repo> && cd aprender_tabla_periodica
docker compose up -d --build
# actualizar:
git pull && docker compose up -d --build
```

Añadir un `README.md` breve con estos pasos y los comandos de desarrollo.

---

## 12. Orden de implementación sugerido

1. Scaffold con Vite, dependencias, Tailwind v4, fuentes, i18n y store.
2. `data/elements.ts`, `data/lessons.ts`, `es.json`, `pt.json`, `concepts.es.ts` y `concepts.pt.ts`, con los tests de datos.
3. Motor (`engine/*`) con sus tests.
4. Componentes base (Button, ProgressBar, ElementTile, PeriodicGrid, FeedbackSheet, Mascot).
5. Los 6 componentes de pregunta.
6. Pantallas (Lección → Inicio → Resultado → Ajustes → Tabla) y rutas.
7. Animaciones, sonido y accesibilidad.
8. Dockerfile, nginx.conf, docker-compose.yml, .dockerignore y README.

## 13. Criterios de aceptación

- [ ] `npm run dev`, `npm run build` y `npm test` funcionan sin errores ni warnings de TypeScript.
- [ ] Las 14 lecciones se pueden jugar de principio a fin en español y en portugués (pt-PT), sin textos sin traducir ni claves i18n visibles.
- [ ] El idioma se cambia desde Ajustes, se aplica al instante y se mantiene al recargar.
- [ ] El progreso (estrellas, XP, racha, fallos, desbloqueos) se mantiene al recargar.
- [ ] Cada elemento nuevo se enseña con una tarjeta antes de preguntar por él y aparece al menos 2 veces en su lección.
- [ ] Toda respuesta muestra una explicación; las falladas se repiten al final.
- [ ] "na" en lugar de "Na" da el aviso "¡Casi!"; "fosforo" se acepta con aviso de tilde.
- [ ] Se ve bien en un móvil de 360 px de ancho y en escritorio.
- [ ] Con "reducir movimiento" activado en el sistema no hay animaciones de movimiento.
- [ ] `docker compose up -d --build` sirve la app en `http://127.0.0.1:8080` y al recargar `/settings` no da error 404.

## 14. Fuera de alcance en v1 (ideas futuras)

Cuentas de usuario y sincronización, panel para docentes, los 118 elementos, configuración electrónica, formulación, masas atómicas, modo contrarreloj, PWA/offline, más idiomas.
