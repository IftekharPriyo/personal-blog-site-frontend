"use client";

import { useEffect } from "react";

/** How much of a section may be out of view and still count as seen. */
const SEEN_MARGIN = 0.25;
const MOVE_MS = 900;
/** A trackpad keeps sending events after the fingers lift. This gap ends one scroll. */
const WHEEL_GAP_MS = 120;
const TOUCH_SETTLE_MS = 140;

/**
 * Resting positions, top to bottom. `position` is where the page can scroll to,
 * and `start` is where that part begins, which may be too low to reach the top.
 */
function getStops() {
  const page = document.documentElement;
  const max = Math.round(page.scrollHeight - window.innerHeight);
  const padding = parseFloat(getComputedStyle(page).scrollPaddingTop) || 0;
  const sections = document.querySelectorAll("[data-scroll-section]");
  const stops = Array.from(sections, (section, index) => {
    const start =
      index === 0
        ? 0
        : Math.round(
            section.getBoundingClientRect().top + window.scrollY - padding,
          );
    return { start, position: Math.min(start, max) };
  });

  // The footer, unless the last section already ends the page.
  if (stops.every((stop) => stop.position < max)) {
    stops.push({ start: page.scrollHeight, position: max });
  }

  return stops;
}

/**
 * Where one scroll should land, or null to scroll normally: at either end of the
 * page, or while a section taller than the screen still has more to read.
 */
function getTarget(direction: 1 | -1) {
  const y = Math.round(window.scrollY);
  const height = window.innerHeight;
  const seen = height * SEEN_MARGIN;
  const stops = getStops();

  if (direction === 1) {
    const next = stops.find((stop) => stop.position > y + 2);
    if (!next) return null;
    return next.start - (y + height) <= seen ? next.position : null;
  }

  const index = stops.findLastIndex((stop) => stop.position < y - 2);
  if (index === -1) return null;

  const { position } = stops[index];
  const nextStart = stops[index + 1]?.start ?? position + height;
  if (nextStart - position <= height + seen) return position;

  // Going back into a tall section: show its end first, then scroll normally.
  const lastScreen = nextStart - height;
  if (y > lastScreen + 2) return lastScreen;
  return y - position <= seen ? position : null;
}

/** Moves between elements marked `data-scroll-section`, one scroll at a time. */
export function SectionScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let movingUntil = 0;
    let lastWheel = 0;
    let isSameWheel = false;
    let touchStartY: number | null = null;
    let settleTimer: ReturnType<typeof setTimeout> | undefined;
    let touchDirection: 1 | -1 | 0 = 0;

    const move = (target: number) => {
      movingUntil = performance.now() + MOVE_MS;
      window.scrollTo({ top: target, behavior: "smooth" });
    };

    const onWheel = (event: WheelEvent) => {
      if (
        reducedMotion.matches ||
        event.defaultPrevented ||
        event.ctrlKey ||
        event.shiftKey ||
        Math.abs(event.deltaX) >= Math.abs(event.deltaY)
      ) {
        return;
      }

      const now = performance.now();
      if (now - lastWheel > WHEEL_GAP_MS) isSameWheel = false;
      lastWheel = now;

      if (now < movingUntil || isSameWheel) {
        event.preventDefault();
        return;
      }

      const target = getTarget(event.deltaY > 0 ? 1 : -1);
      if (target === null) return;

      event.preventDefault();
      isSameWheel = true;
      move(target);
    };

    // Touch keeps its natural movement. Once it stops, finish the step.
    const settle = () => {
      clearTimeout(settleTimer);
      if (!touchDirection || touchStartY !== null) return;

      settleTimer = setTimeout(() => {
        const direction = touchDirection;
        touchDirection = 0;
        if (!direction || reducedMotion.matches) return;

        const target = getTarget(direction);
        if (target !== null) move(target);
      }, TOUCH_SETTLE_MS);
    };

    const onTouchStart = (event: TouchEvent) => {
      clearTimeout(settleTimer);
      touchDirection = 0;
      touchStartY =
        event.touches.length === 1 ? event.touches[0].clientY : null;
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (touchStartY === null) return;
      const distance = touchStartY - event.changedTouches[0].clientY;
      touchStartY = null;
      touchDirection = Math.abs(distance) < 30 ? 0 : distance > 0 ? 1 : -1;
      settle();
    };

    const onTouchCancel = () => {
      touchStartY = null;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", settle, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchCancel, { passive: true });

    return () => {
      clearTimeout(settleTimer);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", settle);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchCancel);
    };
  }, []);

  return null;
}
