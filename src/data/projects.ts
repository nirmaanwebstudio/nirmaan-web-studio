export interface Project {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  tech: string[];
  liveUrl: string;
  caseStudyUrl: string;
}

export const projects: Project[] = [
  {
    id: "pearl-chat",
    index: "01",
    title: "Pearl",
    category: "Real-Time Chat Application",
    description:
      "A modern real-time messaging platform featuring secure authentication, instant messaging, responsive conversations, and a clean user experience built for seamless communication across devices.",
    image: "/projects/pearl.png",
    imageAlt:
      "Pearl chat application showing conversation interface and user sidebar",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "Socket.io",
    ],
    liveUrl: "https://pearl-webapp.vercel.app/",
    caseStudyUrl: "#",
  },
  {
    id: "eat-repeat",
    index: "02",
    title: "Eat Repeat",
    category: "Restaurant Discovery Platform",
    description:
      "A modern restaurant discovery platform that helps users explore restaurants, browse curated menus, and discover their next favorite dining experience through an intuitive and responsive interface.",
    image: "/projects/eat-repeat.png",
    imageAlt:
      "Eat Repeat homepage showcasing featured restaurants and food categories",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Shadcn UI",
    ],
    liveUrl: "https://eat-repeat-next-js.vercel.app/",
    caseStudyUrl: "#",
  },
  {
    id: "code-snippet",
    index: "03",
    title: "Code Snippet",
    category: "Developer Productivity Tool",
    description:
      "A developer-focused application for organizing, managing, and quickly accessing reusable code snippets with a clean interface designed to improve development workflow and productivity.",
    image: "/projects/code-snippet.png",
    imageAlt:
      "Code Snippet application displaying categorized programming snippets",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
    ],
    liveUrl: "https://code-snippet-app-steel.vercel.app/",
    caseStudyUrl: "#",
  },
];