"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AboutSectionsProps {
  sections: Array<{ id: string; label: string; content: ReactNode }>;
}

/** A menu that shows one section at a time. */
export function AboutSections({ sections }: AboutSectionsProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id);

  return (
    <div className="mt-8 lg:mt-10 lg:grid lg:grid-cols-[minmax(0,1fr)_11rem] lg:items-start lg:gap-12">
      <nav
        aria-label="About sections"
        className="mb-10 border-y border-border py-2 lg:sticky lg:top-24 lg:order-2 lg:mb-0 lg:border-y-0 lg:py-0"
      >
        <ul className="flex flex-wrap gap-x-6 lg:flex-col">
          {sections.map((section) => {
            const isActive = section.id === activeId;

            return (
              <li key={section.id}>
                <button
                  type="button"
                  aria-pressed={isActive}
                  aria-controls={`about-${section.id}`}
                  onClick={() => setActiveId(section.id)}
                  className={cn(
                    "min-h-11 cursor-pointer text-left text-base underline-offset-[0.35em] transition-colors duration-150",
                    isActive
                      ? "font-semibold text-primary underline decoration-2"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {section.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="min-w-0">
        {sections.map((section) => (
          <section
            key={section.id}
            id={`about-${section.id}`}
            aria-label={section.label}
            hidden={section.id !== activeId}
          >
            {section.content}
          </section>
        ))}
      </div>
    </div>
  );
}
