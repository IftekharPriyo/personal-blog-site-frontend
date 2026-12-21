"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { ArticleHeading } from "@/types/post";

interface ArticleContentsProps {
  headings: ArticleHeading[];
}

interface ContentsSection {
  heading: ArticleHeading;
  children: ArticleHeading[];
}

function groupBySection(headings: ArticleHeading[]) {
  const sections: ContentsSection[] = [];

  for (const heading of headings) {
    const current = sections.at(-1);
    if (heading.level === 3 && current) current.children.push(heading);
    else sections.push({ heading, children: [] });
  }

  return sections;
}

/** The heading the reader has most recently scrolled past. */
function useCurrentHeading(headings: ArticleHeading[]) {
  const [currentId, setCurrentId] = useState<string>();

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const page = document.documentElement;
      const isAtEnd =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= page.scrollHeight - 2;
      const line = parseFloat(getComputedStyle(page).scrollPaddingTop) + 24;

      const passed = headings.filter((heading) => {
        const element = document.getElementById(heading.id);
        return element && element.getBoundingClientRect().top <= line;
      });

      setCurrentId((isAtEnd ? headings.at(-1) : passed.at(-1))?.id);
    };

    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [headings]);

  return currentId;
}

/** Stays beside the text on wide screens and marks the part being read. */
export function ArticleContents({ headings }: ArticleContentsProps) {
  const navRef = useRef<HTMLElement>(null);
  const currentId = useCurrentHeading(headings);

  // Keep the current item visible when the list is taller than the screen.
  useEffect(() => {
    const nav = navRef.current;
    const item = nav?.querySelector<HTMLElement>("[aria-current]");
    if (!nav || !item) return;

    const navBox = nav.getBoundingClientRect();
    const itemBox = item.getBoundingClientRect();
    if (itemBox.top < navBox.top + 40 || itemBox.bottom > navBox.bottom - 40) {
      nav.scrollTop += itemBox.top - navBox.top - navBox.height / 2;
    }
  }, [currentId]);

  const renderLink = (heading: ArticleHeading, isOpen = false) => {
    const isCurrent = heading.id === currentId;

    return (
      <a
        href={`#${heading.id}`}
        aria-current={isCurrent ? "location" : undefined}
        className={cn(
          "block py-1.5 leading-snug transition-colors duration-150 hover:text-primary",
          isCurrent || isOpen
            ? "font-semibold text-primary"
            : "text-muted-foreground",
        )}
      >
        {heading.text}
      </a>
    );
  };

  return (
    <nav
      ref={navRef}
      aria-label="In this article"
      className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pb-2 text-[0.9375rem] [scrollbar-color:var(--border)_transparent] [scrollbar-width:thin]"
    >
      <h2 className="mb-2 text-xl">In this article</h2>
      <ul>
        {groupBySection(headings).map(({ heading, children }) => {
          const isOpen =
            heading.id === currentId ||
            children.some((child) => child.id === currentId);

          return (
            <li key={heading.id}>
              {renderLink(heading, isOpen)}
              {isOpen && children.length > 0 ? (
                <ul className="mb-1 ml-1 border-l border-border pl-3">
                  {children.map((child) => (
                    <li key={child.id}>{renderLink(child)}</li>
                  ))}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** A fold-out list above the text, for screens without room beside it. */
export function ArticleContentsMenu({ headings }: ArticleContentsProps) {
  return (
    <details className="border-y border-border text-base">
      <summary className="flex min-h-12 cursor-pointer items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">
        In this article
        <span className="contents-toggle text-primary" aria-hidden="true" />
      </summary>
      <nav aria-label="In this article" className="pb-3">
        <ul>
          {headings.map((heading) => (
            <li key={heading.id} className={heading.level === 3 ? "pl-5" : ""}>
              <a
                href={`#${heading.id}`}
                className={cn(
                  "flex min-h-11 items-center py-1.5 leading-snug hover:text-primary",
                  heading.level === 3 && "text-muted-foreground",
                )}
              >
                {heading.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
