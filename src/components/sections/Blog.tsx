import { blogPosts } from "@/data/blog-posts";
import FeaturedArticle from "./blog/FeaturedArticle";
import ArticleRow from "./blog/ArticleRow";

export default function Blog() {
  const [featured, ...rest] = blogPosts;

  return (
    <section
      id="blog-section"
      className="relative w-full bg-background py-12 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="max-w-2xl mb-14 md:mb-20">
          <span className="text-sm font-mono uppercase tracking-widest text-muted-foreground">
            Journal
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter leading-none">
            Notes on building things well.
          </h2>
          <p className="mt-6 text-muted-foreground text-base md:text-lg leading-relaxed">
            Thoughts on design, engineering, and the decisions behind the
            projects we ship.
          </p>
        </div>

        <FeaturedArticle post={featured} />

        <ul className="list-none mt-4">
          {rest.map((post, i) => (
            <ArticleRow key={post.id} post={post} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
