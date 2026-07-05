"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Camera, X } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";
import { Logo } from "../icons/Logo";

const FOOTER_LINKS = {
  Sections: [
    { label: "Services", href: "#service-section" },
    { label: "Process", href: "#process-section" },
    { label: "Projects", href: "#project-section" },
    { label: "Journal", href: "#blog-section" },
    { label: "Contact", href: "#contact-section" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com", icon: Camera },
  { label: "LinkedIn", href: "https://linkedin.com", icon: FaLinkedinIn },
  { label: "Twitter", href: "https://twitter.com", icon: X },
];

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group relative w-fit text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
    >
      {label}
      <span className="absolute left-0 -bottom-0.5 h-px w-full bg-foreground scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
    </Link>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-background border-t border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 pt-16 md:pt-24 pb-8">
        {/* Top: brand + link columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 md:pb-20">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <Logo />
              <div className="flex flex-col justify-center">
                <span className="font-bold text-xl tracking-tighter leading-none">
                  Nirmaan
                </span>
                <span className="text-muted-foreground font-semibold text-[10px] tracking-widest uppercase mt-0.5 leading-none">
                  Web Studio
                </span>
              </div>
            </div>

            <p className="mt-6 text-muted-foreground leading-relaxed max-w-sm">
              We design and build digital products for teams who need more than
              a template — strategy, design, and engineering under one roof.
            </p>

            <div className="flex items-center gap-4 mt-6">
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-2 gap-8"
          >
            {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
              <div key={heading}>
                <span className="text-xs font-semibold uppercase tracking-widest text-foreground">
                  {heading}
                </span>
                <ul className="list-none mt-4 flex flex-col gap-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <FooterLink href={link.href} label={link.label} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Ghost wordmark */}
        <div
          aria-hidden="true"
          className="select-none pointer-events-none -mx-6 md:-mx-8 lg:-mx-12"
        >
          <span className="block text-center font-bold tracking-tighter leading-none text-foreground/4 text-[16vw] whitespace-nowrap">
            N.W.S
          </span>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 pt-8 border-t border-border">
          <p className="text-xs text-muted-foreground">
            © {year} Nirmaan Web Studio. All rights reserved.
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="group flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
