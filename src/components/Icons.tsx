type P = { className?: string };

export const StarIcon = ({ className = "h-6 w-6", filled = true }: P & { filled?: boolean }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <path
      d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"
      fill={filled ? "#facc15" : "#e5e7eb"}
      stroke={filled ? "#ca8a04" : "#d1d5db"}
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  </svg>
);

export const LockIcon = ({ className = "h-6 w-6" }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
    <rect x="5" y="11" width="14" height="10" rx="2.5" />
    <path d="M8 11V8a4 4 0 018 0v3" strokeLinecap="round" />
  </svg>
);

export const FlameIcon = ({ className = "h-5 w-5" }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <path d="M12 2c1 4 5 6 5 11a5 5 0 01-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-6 1-9.5z" fill="#f97316" />
  </svg>
);

export const BoltIcon = ({ className = "h-5 w-5" }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="#facc15" stroke="#ca8a04" strokeWidth="1.2" strokeLinejoin="round" />
  </svg>
);

export const CloseIcon = ({ className = "h-6 w-6" }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const CheckIcon = ({ className = "h-6 w-6" }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export const LearnIcon = ({ className = "h-6 w-6" }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden>
    <path d="M3 10l9-5 9 5-9 5z" />
    <path d="M7 12.5V17c3 2 7 2 10 0v-4.5" strokeLinecap="round" />
  </svg>
);

export const TableIcon = ({ className = "h-6 w-6" }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
    <rect x="3" y="4" width="5" height="5" rx="1" />
    <rect x="16" y="4" width="5" height="5" rx="1" />
    <rect x="3" y="11" width="5" height="5" rx="1" />
    <rect x="9.5" y="11" width="5" height="5" rx="1" />
    <rect x="16" y="11" width="5" height="5" rx="1" />
  </svg>
);

export const GearIcon = ({ className = "h-6 w-6" }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
    <circle cx="12" cy="12" r="3.2" />
    <path
      d="M12 2.8v2.6M12 18.6v2.6M21.2 12h-2.6M5.4 12H2.8M18.5 5.5l-1.8 1.8M7.3 16.7l-1.8 1.8M18.5 18.5l-1.8-1.8M7.3 7.3L5.5 5.5"
      strokeLinecap="round"
    />
  </svg>
);
