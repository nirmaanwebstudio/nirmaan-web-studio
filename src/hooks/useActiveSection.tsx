"use client";

import { useEffect, useState } from "react";

export function useActiveSection(sectionIds: string[]) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        let current = "";

        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            current = entry.target.id;
          }
        });

        if (current) setActive(current);
      },
      {
        threshold: 0.55,
      },
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => observer.disconnect();
  }, [sectionIds]);

  return active;
}
