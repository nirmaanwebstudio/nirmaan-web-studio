"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  reverse?: boolean;
}

export default function ProjectCard({
  project,
  reverse = false,
}: ProjectCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const indexY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <div
      ref={ref}
      className="relative grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-10 items-center"
    >
      {/* Ghost index number */}
      <motion.span
        style={{ y: indexY }}
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-6 lg:top-1/2 lg:-translate-y-1/2 left-0 lg:left-auto right-0 lg:right-0 font-sans font-bold text-[6rem] sm:text-[8rem] lg:text-[10rem] leading-none text-foreground/4 z-0"
      >
        {project.index}
      </motion.span>

      {/* Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className={`relative z-10 lg:col-span-7 ${reverse ? "lg:order-2" : "lg:order-1"}`}
      >
        <Link
          href={project.caseStudyUrl}
          aria-label={`View case study: ${project.title}`}
          className="group relative block aspect-4/3 w-full overflow-hidden rounded-2xl border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring bg-black"
        >
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </Link>
      </motion.div>

      {/* Content */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.08 } },
        }}
        className={`relative z-10 lg:col-span-5 ${reverse ? "lg:order-1" : "lg:order-2"}`}
      >
        <motion.span
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.5 }}
          className="text-sm font-mono uppercase tracking-widest text-muted-foreground"
        >
          {project.category}
        </motion.span>

        <motion.h3
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.5 }}
          className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight"
        >
          {project.title}
        </motion.h3>

        <motion.p
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.5 }}
          className="mt-5 text-muted-foreground leading-relaxed"
        >
          {project.description}
        </motion.p>

        <motion.div
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.5 }}
          className="mt-6 flex flex-wrap gap-2"
        >
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-xs dark:bg-accent/9 bg-black/8 px-4 py-1.5 rounded-full border border-border text-slate-900 dark:text-slate-200 tracking-wide"
            >
              {t}
            </span>
          ))}
        </motion.div>

        <motion.div
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.5 }}
          className="mt-8 flex items-center gap-6"
        >
          <Link
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-semibold px-3 py-2  sm:px-5 sm:py-3 rounded-xl bg-foreground text-background transition-transform duration-300 active:scale-95 hover:opacity-90"
          >
            Visit Project
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <Link
            href={project.caseStudyUrl}
            className="group relative inline-flex items-center gap-1.5 text-sm font-semibold"
          >
            <span className="relative">
              View Case Study
              <span className="absolute left-0 -bottom-1 h-px w-full bg-foreground scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
            </span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
