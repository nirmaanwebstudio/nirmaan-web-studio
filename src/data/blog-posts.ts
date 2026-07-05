export interface BlogPost {
  id: string;
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  date: string;
  readingTime: string;
  featured?: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "why-fast-websites-still-lose-customers",
    category: "Product Strategy",
    title: "Why Fast Websites Still Lose Customers",
    excerpt:
      "Performance scores don't correlate with conversions the way most teams assume. Here's what we've found actually moves the needle after auditing 40+ sites.",
    image: "/blogs/losing_customers.png",
    imageAlt: "Laptop showing a website performance dashboard",
    date: "Jun 18, 2026",
    readingTime: "7 min read",
    featured: true,
  },
  {
    id: "2",
    slug: "design-systems-that-survive-contact-with-engineering",
    category: "Design",
    title: "Design Systems That Survive Contact With Engineering",
    excerpt: "Most design systems die at handoff. This is how to build one that doesn't.",
    image: "/blogs/losing_customers.png",
    imageAlt: "Component library shown in a design tool",
    date: "Jun 4, 2026",
    readingTime: "5 min read",
  },
  {
    id: "3",
    slug: "the-real-cost-of-a-slow-checkout",
    category: "E-commerce",
    title: "The Real Cost of a Slow Checkout",
    excerpt: "A 400ms delay at checkout cost one client 6% of monthly revenue. Here's the math.",
    image: "/blogs/losing_customers.png",
    imageAlt: "E-commerce checkout flow on a mobile screen",
    date: "May 22, 2026",
    readingTime: "4 min read",
  },
  {
    id: "4",
    slug: "seo-in-2026-what-actually-changed",
    category: "SEO",
    title: "SEO in 2026: What Actually Changed",
    excerpt: "Less about keywords, more about structure. A practical breakdown for founders.",
    image: "/blogs/losing_customers.png",
    imageAlt: "Search engine results page on a monitor",
    date: "May 9, 2026",
    readingTime: "6 min read",
  },
];