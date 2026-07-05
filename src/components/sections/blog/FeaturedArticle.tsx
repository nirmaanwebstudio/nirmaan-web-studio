"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BlogPost } from "@/data/blog-posts";

export default function FeaturedArticle({ post }: { post: BlogPost }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-16 md:pb-20 border-b border-border"
    >
      <Link
        href={`/blog/${post.slug}`}
        aria-label={`Read: ${post.title}`}
        className="group relative lg:col-span-7 block aspect-16/10 w-full overflow-hidden rounded-2xl border border-border bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </Link>

      <div className="lg:col-span-5">
        <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full border border-border text-muted-foreground">
          {post.category}
        </span>

        <h3 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight">
          {post.title}
        </h3>

        <p className="mt-5 text-muted-foreground text-base md:text-lg leading-relaxed">
          {post.excerpt}
        </p>

        <div className="mt-5 flex items-center gap-3 text-sm text-muted-foreground">
          <span>{post.date}</span>
          <span aria-hidden="true">·</span>
          <span>{post.readingTime}</span>
        </div>

        <Link
          href={`/blog/${post.slug}`}
          className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold"
        >
          <span className="relative">
            Read Article
            <span className="absolute left-0 -bottom-1 h-px w-full bg-foreground scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
          </span>
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
}
