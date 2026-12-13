export function Face({ mood, poke }: { mood: string; poke: () => void }) {
  return (
    <button
      className={"face " + mood}
      aria-label="Poke calculator eyes"
      onClick={poke}
    >
      <svg viewBox="0 0 92 68" fill="currentColor" aria-hidden="true">
        <g className="eyes">
          {[26, 66].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy="31" rx="7" ry="11" />
              <circle cx={x + 2} cy="27" r="2.2" fill="#faffdf" />
            </g>
          ))}
        </g>
        <path
          d={
            mood === "angry"
              ? "M14 9l18 8m28 0 18-8"
              : mood === "happy"
                ? "M16 15q9-10 18-3m24 0q8-7 17 3"
                : "M13 15Q22 14 29 6M60 9Q71 7 78 14"
          }
          stroke="currentColor"
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d={
            mood === "happy"
              ? "M34 46q12 23 24 0Z"
              : mood === "busy"
                ? "M32 52q4-8 9-1t9 0t10 1"
                : mood === "angry" || mood === "tired"
                  ? "M35 55q10-12 22 0"
                  : "M36 49q5 7 10 1t10 1"
          }
          fill="none"
          stroke="currentColor"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <path
          d="M12 45l-2 5m9-5-2 5m56-5-2 5m9-5-2 5"
          stroke="#bd7860"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}
export function Doodles() {
  return (
    <svg
      className="doodles"
      viewBox="0 0 1100 680"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <g transform="translate(147 118) rotate(-12)">
        <path d="M0 4C10-16 32 0 0 22l20 1m9-9 18-1M38 4v18M58 5c10-20 31-5 0 17h20m11-13h15m-15 8h15m12-16c1-14 27-12 18 2-4 6-11 3-10 13m0 8v1" />
        <path d="M37 34q51-5 98 1" stroke="#f58c6d" strokeWidth="5" />
      </g>
      <path
        d="M82 295q27-5 29-39 3 33 27 37-24 4-25 36-4-29-31-34Z"
        fill="#ffcf56"
      />
      <path d="M139 254h16m-8-9v18M238 554h18m-9-10v20" />
      <path d="M98 455c-23-56 54-75 64-32 11 48-44 40-35-7 12-65 76 0 38 37-32 30-77 4-48-45 29-48 96 23 40 51-42 21-67-52-15-57 36-4 16 59 64 45q42-9 62-53m-29 12 30-15-3 32" />
      <g transform="translate(922 164) rotate(-24)">
        <circle r="39" fill="#c6aff9" />
        <path d="M-36-15C-102-11-85 15 2 14S100-12 36-15M-37 14q35 5 73-1M-22-18l8-6" />
        <path d="M61-43h16m-8-9v18M-82 30h14m-7-7v14" />
      </g>
      <path
        d="M853 315q14-2 17-26 3 23 17 25-14 5-16 25-3-22-18-24Z"
        fill="#ffcf56"
      />
      <g transform="translate(932 419) rotate(14)">
        <path d="M0 0h-33l-10 54 23-4-8 45 47-65-28 4Z" fill="#ff9076" />
        <path d="m-63 57-20 9m27 7-12 16m98-72 16-12m-10 27 18-2" />
      </g>
      <path d="M808 575q20-29 38-5t35-7 38-7" />
    </svg>
  );
}
