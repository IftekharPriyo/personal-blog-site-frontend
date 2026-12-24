"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";

interface ArticleShareProps {
  description: string;
  heading?: string;
  title: string;
  url: string;
}

type CopyStatus = "idle" | "copied" | "error";

const actionClassName =
  "text-link inline-flex min-h-11 items-center gap-1.5";

export function ArticleShare({
  description,
  heading = "Share this article",
  title,
  url,
}: ArticleShareProps) {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const resetTimer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
    },
    [],
  );

  function scheduleStatusReset() {
    if (resetTimer.current) window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopyStatus("idle"), 2_000);
  }

  async function copyLink() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const input = document.createElement("textarea");
        input.value = url;
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        const copied = document.execCommand("copy");
        input.remove();
        if (!copied) throw new Error("Copy command failed");
      }

      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }

    scheduleStatusReset();
  }

  async function shareArticle() {
    if (!navigator.share) {
      await copyLink();
      return;
    }

    try {
      await navigator.share({ title, text: description, url });
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      await copyLink();
    }
  }

  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
  const xUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
  const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`;
  const copyLabel =
    copyStatus === "copied"
      ? "Copied"
      : copyStatus === "error"
        ? "Copy failed"
        : "Copy link";

  return (
    <section
      className="text-base"
      aria-labelledby="share-article-heading"
    >
      <h2 id="share-article-heading" className="text-xl">
        {heading}
      </h2>
      <div className="mt-1 flex flex-wrap gap-x-5">
        <button type="button" className={actionClassName} onClick={shareArticle}>
          <Share2 className="size-4" aria-hidden="true" />
          Share
        </button>
        <button type="button" className={actionClassName} onClick={copyLink}>
          {copyStatus === "copied" ? (
            <Check className="size-4" aria-hidden="true" />
          ) : (
            <Link2 className="size-4" aria-hidden="true" />
          )}
          <span aria-live="polite">{copyLabel}</span>
        </button>
        {[
          ["Facebook", facebookUrl],
          ["X", xUrl],
          ["LinkedIn", linkedInUrl],
          ["WhatsApp", whatsappUrl],
        ].map(([label, href]) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer noopener"
            className={actionClassName}
          >
            {label}
          </a>
        ))}
      </div>
    </section>
  );
}
