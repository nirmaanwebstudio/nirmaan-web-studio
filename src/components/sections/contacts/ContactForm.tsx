"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Loader2, ArrowRight } from "lucide-react";
import Field from "./Field";
import ChipGroup from "./ChipGroup";
import { budgetOptions, serviceOptions } from "@/data/contact-options";

type Status = "idle" | "submitting" | "success";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [budget, setBudget] = useState<string[]>([]);
  const [services, setServices] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("idle");

  const toggleBudget = (value: string) =>
    setBudget((prev) => (prev.includes(value) ? [] : [value]));

  const toggleService = (value: string) =>
    setServices((prev) =>
      prev.includes(value) ? prev.filter((s) => s !== value) : [...prev, value],
    );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");

    // TODO: replace with real submit logic (API route / email service)
    await new Promise((resolve) => setTimeout(resolve, 1200));

    setStatus("success");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-6 rounded-2xl border border-border bg-card/40 p-6 sm:p-8 md:p-10"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Field
          label="Name"
          name="name"
          required
          value={name}
          onChange={setName}
          placeholder="John Doe"
        />
        <Field
          label="Email"
          name="email"
          type="email"
          required
          value={email}
          onChange={setEmail}
          placeholder="john@company.com"
        />
      </div>

      <Field
        label="Company"
        name="company"
        value={company}
        onChange={setCompany}
        placeholder="Company Inc."
      />

      <ChipGroup
        label="Project Budget"
        options={budgetOptions}
        selected={budget}
        onToggle={toggleBudget}
      />
      <ChipGroup
        label="Services Required"
        options={serviceOptions}
        selected={services}
        onToggle={toggleService}
      />

      <Field
        label="Message"
        name="message"
        as="textarea"
        required
        value={message}
        onChange={setMessage}
        placeholder="Tell us about your project..."
      />

      <button
        type="submit"
        disabled={status !== "idle"}
        className="group mt-2 w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-foreground text-background text-sm font-semibold transition-all duration-300 active:scale-[0.98] hover:opacity-90 disabled:opacity-70"
      >
        <AnimatePresence mode="wait" initial={false}>
          {status === "idle" && (
            <motion.span
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              Send Message
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.span>
          )}
          {status === "submitting" && (
            <motion.span
              key="submitting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              <Loader2 className="w-4 h-4 animate-spin" />
              Sending
            </motion.span>
          )}
          {status === "success" && (
            <motion.span
              key="success"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              Message Sent
            </motion.span>
          )}
        </AnimatePresence>
      </button>

      <p aria-live="polite" className="sr-only">
        {status === "submitting" && "Sending your message"}
        {status === "success" && "Your message has been sent"}
      </p>
    </form>
  );
}
