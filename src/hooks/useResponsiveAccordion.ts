"use client";

import { useEffect, useState } from "react";

export function useResponsiveAccordion(desktopBreakpoint = 1000) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(`(min-width: ${desktopBreakpoint}px)`);
    const update = () => setIsDesktop(mediaQuery.matches);

    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, [desktopBreakpoint]);

  const toggle = (index: number) => {
    if (!isDesktop) setOpenIndex((current) => (current === index ? null : index));
  };

  return {
    isDesktop,
    isExpanded: (index: number) => isDesktop || openIndex === index,
    toggle,
  };
}
