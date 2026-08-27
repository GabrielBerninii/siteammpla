"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export function MobileStickyCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <aside className={`mobile-sticky-cta${isVisible ? " is-visible" : ""}`} aria-hidden={!isVisible}>
      <Image className="mobile-sticky-logo" src="/assets/logos/ammpla-mob-white.svg" alt="AMMPLA MOB" width={60} height={34} />
      <a href="#download" tabIndex={isVisible ? 0 : -1}>Baixar o app</a>
    </aside>
  );
}
