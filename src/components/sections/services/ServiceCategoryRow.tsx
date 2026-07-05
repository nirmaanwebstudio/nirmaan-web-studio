"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowUpRight } from "lucide-react";
import { ServiceCategory } from "@/components/sections/services/service-categories";

interface ServiceCategoryRowProps {
  category: ServiceCategory;
  isOpen: boolean;
  onToggle: () => void;
}

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0 },
};

export default function ServiceCategoryRow({
  category,
  isOpen,
  onToggle,
}: ServiceCategoryRowProps) {
  return (
    <div className="relative border-t border-border last:border-b overflow-hidden">
      {/* Ghost number, decorative */}
      <span
        aria-hidden="true"
        className={`pointer-events-none select-none absolute right-0 top-0 font-bold leading-none text-foreground/[0.03] transition-all duration-500 ${
          isOpen
            ? "text-[10rem] md:text-[14rem] opacity-100"
            : "text-[6rem] opacity-0"
        }`}
      >
        {category.index}
      </span>

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen ? "true" : "false"}
        aria-controls={`category-panel-${category.id}`}
        className="relative z-10 w-full flex items-center gap-6 py-8 md:py-10 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
      >
        <span
          className={`font-mono text-sm md:text-base tabular-nums shrink-0 transition-colors duration-300 ${
            isOpen
              ? "text-foreground dark:text-accent"
              : "text-muted-foreground"
          }`}
        >
          {category.index}
        </span>

        <div className="flex-1 min-w-0">
          <h3
            className={`text-xl sm:text-2xl md:text-4xl font-bold tracking-tight transition-transform duration-300 ease-out ${
              isOpen ? "translate-x-1" : "translate-x-0"
            }`}
          >
            {category.title}
          </h3>
          <p
            className={`mt-1 text-sm md:text-base text-muted-foreground transition-opacity duration-300 ${
              isOpen ? "opacity-100" : "opacity-70"
            }`}
          >
            {category.descriptor}
          </p>
        </div>

        <Plus
          className={`shrink-0 w-6 h-6 md:w-7 md:h-7 transition-transform duration-300 ${
            isOpen
              ? "rotate-45 text-foreground dark:text-accent"
              : "rotate-0 text-muted-foreground"
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`category-panel-${category.id}`}
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="relative z-10 overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-10 md:pb-14">
              <div className="lg:col-span-4">
                <p className="text-muted-foreground leading-relaxed max-w-sm">
                  {category.description}
                </p>
              </div>

              <motion.ul
                variants={listVariants}
                initial="hidden"
                animate="visible"
                className="lg:col-span-8 flex flex-col"
              >
                {category.subServices.map((service, i) => (
                  <motion.li
                    key={service}
                    variants={itemVariants}
                    className="group flex items-center justify-between gap-4 py-4 border-b border-border/60 last:border-b-0"
                  >
                    <span className="flex items-center gap-4">
                      <span className="font-mono text-xs text-muted-foreground w-6">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-base md:text-lg font-medium">
                        {service}
                      </span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
