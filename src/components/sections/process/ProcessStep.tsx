"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ProcessStep as ProcessStepType } from "@/data/process";

interface ProcessStepProps {
  step: ProcessStepType;
  isFirst: boolean;
}

export default function ProcessStep({ step, isFirst }: ProcessStepProps) {
  const ref = useRef<HTMLLIElement>(null);
  const isActive = useInView(ref, { margin: "-40% 0px -40% 0px" });

  return (
    <li
      ref={ref}
      className={`relative pl-4 md:pl-8 py-12 md:py-16 ${
        isFirst ? "border-t-0" : "border-t border-border"
      }`}
    >
      {/* Traveling accent indicator */}
      {isActive && (
        <motion.div
          layoutId="process-active-indicator"
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="absolute left-0 top-16 md:top-24 bottom-16 md:bottom-24 w-px bg-foreground dark:bg-accent"
          aria-hidden="true"
        />
      )}
      {/* Static faint guide line, always present */}
      <div
        className="absolute left-0 top-16 md:top-24 bottom-16 md:bottom-24 w-px bg-border"
        aria-hidden="true"
      />

      <div className="flex items-baseline gap-4 mb-4">
        <span
          className={`font-mono text-xs uppercase tracking-widest transition-colors duration-500 ${
            isActive
              ? "text-foreground dark:text-accent"
              : "text-muted-foreground"
          }`}
        >
          Step {step.index}
        </span>
      </div>

      <motion.h3
        animate={{
          opacity: isActive ? 1 : 0.4,
          scale: isActive ? 1 : 0.98,
        }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight leading-none origin-left"
      >
        {step.title}
      </motion.h3>

      <motion.p
        animate={{ opacity: isActive ? 1 : 0.35 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mt-6 text-muted-foreground text-base md:text-lg leading-relaxed max-w-xl"
      >
        {step.description}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-20%" }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-8 flex flex-wrap gap-2"
      >
        {step.keyPoints.map((point) => (
          <span
            key={point}
            className="text-xs dark:bg-accent/9 bg-black/8 px-4 py-1.5 rounded-full border border-border text-slate-900 dark:text-slate-200 tracking-wide"
          >
            {point}
          </span>
        ))}
      </motion.div>
    </li>
  );
}
