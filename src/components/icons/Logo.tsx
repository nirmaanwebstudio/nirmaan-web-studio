export function Logo() {
  return (
    <svg
      xmlns="http://w3.org"
      viewBox="110 115 160 160"
      fill="none"
      aria-hidden="true"
      className="w-10 h-10 md:w-12 md:h-12 transition-all duration-300 ease-in-out fill-black dark:fill-white stroke-black dark:stroke-white"
    >
      <path d="M140 120 h100 a15 15 0 0 1 15 15 v15 h-130 v-15 a15 15 0 0 1 15 -15 z" />

      <circle
        cx="152"
        cy="128"
        r="3"
        className="fill-white dark:fill-black"
        opacity="0.9"
      />
      <circle
        cx="162"
        cy="128"
        r="3"
        className="fill-white dark:fill-black"
        opacity="0.9"
      />
      <circle
        cx="172"
        cy="128"
        r="3"
        className="fill-white dark:fill-black"
        opacity="0.9"
      />

      <path d="M150 155 v115 h22 v-75 l62 75 h21 v-90 h-22 v62 l-52 -62 z" />

      <g transform="translate(202, 150)">
        <path
          d="M12 5 l-10 7 l10 7"
          fill="none"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22 5 l10 7 l-10 7"
          fill="none"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      <rect x="130" y="170" width="10" height="10" />
      <rect x="115" y="180" width="10" height="10" />
      <rect x="123" y="195" width="10" height="10" />
      <rect x="132" y="210" width="12" height="12" />
      <rect x="113" y="222" width="10" height="10" />
      <rect x="128" y="235" width="10" height="10" />
      <rect x="138" y="248" width="10" height="10" />
      <rect x="146" y="260" width="8" height="8" />

      <g>
        <circle cx="205" cy="265" r="7" />
        <circle
          cx="230"
          cy="235"
          r="5"
          className="fill-white dark:fill-black"
        />

        <line
          x1="210"
          y1="260"
          x2="260"
          y2="215"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <path
          d="M248 215 h14 v14"
          fill="none"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="rotate(-5 260 215)"
        />
      </g>
    </svg>
  );
}
