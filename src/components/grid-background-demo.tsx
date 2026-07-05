import React from "react";

export default function GridBackgroundDemo() {
  return (
    <div className="absolute inset-0 h-full w-full bg-background select-none pointer-events-none">
      {/* High-Contrast SVG Grid Overlay Pattern */}
      <svg
        className="absolute inset-0 h-full w-full stroke-neutral-200 dark:stroke-neutral-800 opacity-60 dark:opacity-40"
        width="100%"
        height="100%"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="hero-grid-pattern"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
            x="0"
            y="0"
          >
            <path d="M.5 40V.5H40" fill="none" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid-pattern)" />
      </svg>

      {/* Aesthetic Smooth Radial Vignette Gradient Layer */}
      <div
        className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent"
        style={{
          background:
            "radial-gradient(circle at center, transparent 30%, var(--background) 80%)",
        }}
      />
    </div>
  );
}
