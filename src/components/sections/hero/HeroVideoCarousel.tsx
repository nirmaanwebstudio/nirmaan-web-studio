"use client";

import { useEffect, useState } from "react";

const heroVideos = [
  {
    src: "/video/video1.mp4",
    alt: "Team collaborating on a product design in Figma",
  },
  {
    src: "/video/tech_video.mp4",
    alt: "Code editor building a Next.js application",
  },
  {
    src: "/video/ai_video.mp4",
    alt: "Interactive UI prototype in motion",
  },
  {
    src: "/video/youtube_video.mp4",
    alt: "Deployment dashboard and server monitoring",
  },
];

export default function HeroVideoCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % heroVideos.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden rounded-2xl border border-border bg-card">
      {heroVideos.map((video, i) => (
        <video
          key={`${video.src}-${i}`}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-label={video.alt}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out ${
            i === index ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <source src={video.src} type="video/mp4" />
        </video>
      ))}

      {/* Progress dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20">
        {heroVideos.map((_, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={`h-1 rounded-full transition-all duration-300 ${
              i === index ? "w-6 bg-white" : "w-1.5 bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
