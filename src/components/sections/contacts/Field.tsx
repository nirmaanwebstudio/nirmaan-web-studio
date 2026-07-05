"use client";

import { useId } from "react";

interface FieldProps {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  as?: "input" | "textarea";
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function Field({
  label,
  name,
  type = "text",
  required = false,
  as = "input",
  value,
  onChange,
  placeholder,
}: FieldProps) {
  const id = useId();

  const sharedClasses =
    "w-full rounded-xl border border-border bg-card px-4 py-3.5 text-base text-foreground placeholder:text-muted-foreground/60 outline-none transition-all duration-200 focus:border-foreground focus:ring-4 focus:ring-foreground/5 dark:focus:ring-accent/10 dark:focus:border-accent resize-none";

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2"
      >
        {label} {required && <span aria-hidden="true">*</span>}
      </label>

      {as === "textarea" ? (
        <textarea
          id={id}
          name={name}
          required={required}
          rows={5}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={sharedClasses}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          required={required}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={sharedClasses}
        />
      )}
    </div>
  );
}
