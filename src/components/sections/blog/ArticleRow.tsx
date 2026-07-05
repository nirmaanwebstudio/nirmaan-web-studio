"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BlogPost } from "@/data/blog-posts";

export default function ArticleRow({
  post,
  index,
}: {
  post: BlogPost;
  index: number;
}) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="border-b border-border last:border-b-0"
    >
      <Link
        href={`/blog/${post.slug}`}
        aria-label={`Read: ${post.title}`}
        className="group flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 py-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
      >
        <span className="shrink-0 text-xs font-semibold uppercase tracking-widest text-muted-foreground w-40">
          {post.category}
        </span>

        <span className="flex-1 min-w-0 text-xl sm:text-2xl font-semibold tracking-tight transition-transform duration-300 group-hover:translate-x-1">
          {post.title}
        </span>

        <span className="shrink-0 flex items-center gap-3 text-sm text-muted-foreground">
          {post.date}
          <span aria-hidden="true">·</span>
          {post.readingTime}
        </span>

        <ArrowRight className="shrink-0 w-4 h-4 text-muted-foreground opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
      </Link>
    </motion.li>
  );
}
