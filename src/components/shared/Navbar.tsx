"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { RxHamburgerMenu, RxCross2 } from "react-icons/rx";
import { motion, AnimatePresence } from "framer-motion";
import { Separator } from "../ui/separator";
import { useActiveSection } from "@/hooks/useActiveSection";
import { Logo } from "../icons/Logo";
import ThemeToggle from "../icons/ThemeToggle";
import { ArrowRight } from "lucide-react";

const NAV_ITEMS = [
  { id: "service-section", label: "Services" },
  { id: "process-section", label: "Process" },
  { id: "project-section", label: "Projects" },
  { id: "blog-section", label: "Journal" },
  { id: "contact-section", label: "Contact" },
] as const;

function Navbar() {
  const active = useActiveSection(NAV_ITEMS.map((item) => item.id));
  const [isOpen, setIsOpen] = useState(false);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setIsOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Close automatically if window is resized up to desktop
  useEffect(() => {
    function onResize() {
      if (window.innerWidth >= 1024) setIsOpen(false);
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const linkClass = (id: string) =>
    `relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
      active === id
        ? "bg-foreground text-background"
        : "text-foreground/70 hover:text-foreground hover:bg-muted"
    }`;

  return (
    <>
      <header className="fixed top-0 z-50 h-16 w-full border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex h-full items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <Link
            className="group flex items-center gap-3 transition-transform duration-200 active:scale-[0.98]"
            href="/"
            onClick={() => setIsOpen(false)}
          >
            <div className="flex items-center justify-center shrink-0">
              <Logo />
            </div>

            <div className="flex flex-col justify-center">
              <span className="text-foreground font-sans font-bold text-xl md:text-2xl tracking-tighter leading-none transition-colors duration-300">
                Nirmaan
              </span>
              <span className="text-muted-foreground font-sans font-semibold text-[10px] md:text-xs tracking-widest uppercase mt-0.5 leading-none transition-colors duration-300">
                Web Studio
              </span>
            </div>
          </Link>

          {/* DESKTOP NAV LINKS */}
          <nav aria-label="Secondary">
            <ul className="flex list-none items-center gap-1 max-lg:hidden">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`#${item.id}`}
                    aria-current={active === item.id ? "page" : undefined}
                    className={linkClass(item.id)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3 md:gap-4 select-none">
            <div className="flex items-center justify-center transition-transform duration-200 hover:scale-105 active:scale-95">
              <ThemeToggle />
            </div>

            <Button
              asChild
              className="hidden md:inline-flex px-6 h-11 text-sm font-semibold tracking-tight rounded-xl border border-foreground bg-foreground text-background transition-all duration-300 ease-out hover:bg-transparent hover:text-foreground active:scale-[0.98]"
            >
              <Link
                className="p-2 rounded-xl border border-foreground bg-foreground text-background transition-colors duration-300 hover:flex-row-reverse hover:bg-transparent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98]"
                href="#contact-section"
              >
                <span className="text-base font-semibold sm:text-lg">
                  Get in Touch
                </span>

                <ArrowRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:scale-110" />
              </Link>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-panel"
              className="h-11 w-11 rounded-full lg:hidden flex items-center justify-center border border-border bg-background hover:bg-muted text-foreground transition-all duration-200 active:scale-95 group"
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isOpen ? (
                  <motion.span
                    key="close"
                    initial={{ opacity: 0, rotate: -45 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 45 }}
                    transition={{ duration: 0.2 }}
                    className="flex"
                  >
                    <RxCross2 className="w-5 h-5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ opacity: 0, rotate: 45 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: -45 }}
                    transition={{ duration: 0.2 }}
                    className="flex"
                  >
                    <RxHamburgerMenu className="w-5 h-5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>
          </div>
        </div>

        <Separator className="bg-border" />
      </header>
      {/* MOBILE MENU PANEL */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-background overflow-y-auto"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col h-full px-6 sm:px-8 py-10"
            >
              <ul className="flex flex-col list-none">
                {NAV_ITEMS.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.05 + i * 0.05 }}
                    className="border-b border-border"
                  >
                    <Link
                      href={`#${item.id}`}
                      onClick={() => setIsOpen(false)}
                      aria-current={active === item.id ? "true" : undefined}
                      className={`flex items-center justify-between py-6 text-3xl font-bold tracking-tight transition-colors duration-200 ${
                        active === item.id
                          ? "text-foreground dark:text-accent"
                          : "text-foreground/60"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.3 }}
                className="mt-auto pt-10"
              >
                <a
                  href="#contact-section"
                  className="group mt-8 inline-flex w-fit flex-row items-center gap-3 rounded-xl border border-foreground bg-foreground px-8 py-4 text-background transition-colors duration-300 hover:flex-row-reverse hover:bg-transparent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98] md:mt-10"
                >
                  <span className="text-base font-semibold sm:text-lg">
                    Contact Us
                  </span>

                  <ArrowRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:scale-110" />
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
      ;
    </>
  );
}

export default Navbar;
