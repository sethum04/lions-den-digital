export function LionMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 46 52"
      fill="none"
      aria-hidden="true"
    >
      <g
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path d="m23 2 8 4 7 .2-1.3 5.4 5.3 8.1-2.9 2.7 1.2 8.3-4-1.4-1.5 9.1-4.6-1.6L23 50l-7.2-13.2-4.6 1.6-1.5-9.1-4 1.4 1.2-8.3L4 19.7l5.3-8.1L8 6.2l7-.2L23 2Z" />
        <path d="m12 9 5 1.8L23 7l6 3.8L34 9l-1.8 7.5 1.2 7.7L28 34l-5 3-5-3-5.4-9.8 1.2-7.7L12 9Z" />
        <path d="m14 17 6.5 2.9 1.4 6m10.1-8.9-6.5 2.9-1.4 6M18.7 27.1 23 29.5l4.3-2.4-4.3-1.4-4.3 1.4Zm4.3 2.4v2.9m-4.2-1 4.2 1 4.2-1M9 16l2.2 4.5-2.5 5.3M37 16l-2.2 4.5 2.5 5.3M16 29l.7 5.8m13.3-5.8-.7 5.8M19 38l4 6 4-6" />
      </g>
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="wordmark">
      <LionMark />
      <span>
        Lions Den<span className="wordmark-sub">Digital</span>
      </span>
    </span>
  );
}
