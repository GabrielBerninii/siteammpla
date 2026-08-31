"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";

type SmoothAnchorProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
};

const SCROLL_DURATION = 680;
let activeScrollAnimation: number | null = null;

function easeInOutCubic(progress: number) {
  return progress < 0.5
    ? 4 * progress * progress * progress
    : 1 - Math.pow(-2 * progress + 2, 3) / 2;
}

export function SmoothAnchor({ href, onClick, ...props }: SmoothAnchorProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !href.startsWith("#")
    ) {
      return;
    }

    const target = document.getElementById(href.slice(1));
    if (!target) return;

    event.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scrollMarginTop = Number.parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0;
    const startPosition = window.scrollY;
    const documentLimit = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const targetPosition = Math.min(
      documentLimit,
      Math.max(0, target.getBoundingClientRect().top + startPosition - scrollMarginTop),
    );

    if (activeScrollAnimation !== null) {
      window.cancelAnimationFrame(activeScrollAnimation);
      activeScrollAnimation = null;
    }

    if (reduceMotion) {
      window.scrollTo({ top: targetPosition, behavior: "auto" });
      window.history.pushState(null, "", href);
      return;
    }

    const distance = targetPosition - startPosition;
    const startedAt = window.performance.now();

    const animateScroll = (now: number) => {
      const progress = Math.min((now - startedAt) / SCROLL_DURATION, 1);
      window.scrollTo(0, startPosition + distance * easeInOutCubic(progress));

      if (progress < 1) {
        activeScrollAnimation = window.requestAnimationFrame(animateScroll);
      } else {
        activeScrollAnimation = null;
      }
    };

    activeScrollAnimation = window.requestAnimationFrame(animateScroll);
    window.history.pushState(null, "", href);
  };

  return <a href={href} onClick={handleClick} {...props} />;
}
