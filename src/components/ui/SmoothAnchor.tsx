"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";

type SmoothAnchorProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
};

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

    target.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });

    window.history.pushState(null, "", href);
  };

  return <a href={href} onClick={handleClick} {...props} />;
}
