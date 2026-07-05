"use client";

import { useState } from "react";
import { serviceCategories } from "@/components/sections/services/service-categories";
import ServiceCategoryRow from "./services/ServiceCategoryRow";

export default function Services() {
  const [openId, setOpenId] = useState<string | null>(serviceCategories[0].id);

  return (
    <section
      id="service-section"
      className="relative w-full bg-background py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="max-w-2xl mb-16 md:mb-24">
          <span className="text-sm font-mono uppercase tracking-widest text-muted-foreground">
            What We Do
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter leading-none">
            Five disciplines. One studio.
          </h2>
          <p className="mt-6 text-muted-foreground text-base md:text-lg leading-relaxed">
            Expand a category to see exactly what&apos;s included — no vague
            bullet points, no guessing what you&apos;re paying for.
          </p>
        </div>

        <div>
          {serviceCategories.map((category) => (
            <ServiceCategoryRow
              key={category.id}
              category={category}
              isOpen={openId === category.id}
              onToggle={() =>
                setOpenId((current) =>
                  current === category.id ? null : category.id,
                )
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
