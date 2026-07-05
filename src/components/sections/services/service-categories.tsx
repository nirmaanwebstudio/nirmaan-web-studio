export interface ServiceCategory {
  id: string;
  index: string;
  title: string;
  descriptor: string;
  description: string;
  subServices: string[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "web-development",
    index: "01",
    title: "Web Development",
    descriptor: "Sites and applications built to last.",
    description:
      "From a single landing page to a full custom application, we build on modern, maintainable foundations — fast by default, easy to extend later.",
    subServices: [
      "Business Websites",
      "Landing Pages",
      "Portfolio Websites",
      "E-commerce Websites",
      "Custom Web Applications",
    ],
  },
  {
    id: "youtube-services",
    index: "02",
    title: "YouTube Services",
    descriptor: "Channels built to be found and followed.",
    description:
      "We handle the parts creators don't have time for — setup, branding, and the optimization work that turns casual viewers into subscribers.",
    subServices: [
      "Channel Setup",
      "Thumbnail Design",
      "SEO Optimization",
      "Channel Branding",
      "Video Publishing Support",
    ],
  },
  {
    id: "facebook-ads",
    index: "03",
    title: "Facebook Ads",
    descriptor: "Spend that's tied to actual results.",
    description:
      "Campaigns built around a clear objective, tested against real audiences, and optimized continuously — not set-and-forget.",
    subServices: [
      "Campaign Strategy",
      "Lead Generation",
      "Conversion Ads",
      "Audience Research",
      "Performance Optimization",
    ],
  },
  {
    id: "content-writing",
    index: "04",
    title: "Content Writing",
    descriptor: "Words that match how your brand actually sounds.",
    description:
      "Copy that's written for the reader first and the algorithm second — clear, on-brand, and built to convert without sounding like everyone else.",
    subServices: [
      "Website Content",
      "Landing Page Copy",
      "Product Descriptions",
      "Brand Copywriting",
    ],
  },
  {
    id: "blog-writing",
    index: "05",
    title: "Blog Writing",
    descriptor: "Long-form content with a strategy behind it.",
    description:
      "Every article is planned around search intent and topic authority, not just published and forgotten — content that keeps working months later.",
    subServices: [
      "SEO Blog Articles",
      "Technical Blogs",
      "Business Blogs",
      "Long-form Content",
      "Content Strategy",
    ],
  },
];