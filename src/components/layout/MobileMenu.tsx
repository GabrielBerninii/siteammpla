"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/data/content";
import { DRIVER_ANDROID_URL } from "@/data/links";
import { SmoothAnchor } from "@/components/ui/SmoothAnchor";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <div className={`mobile-menu${isOpen ? " is-open" : ""}`}>
      <button
        className="menu-button"
        type="button"
        aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((value) => !value)}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>
      <nav id="mobile-navigation" className="mobile-navigation" aria-label="Navegação mobile" aria-hidden={!isOpen}>
        <div className="mobile-navigation-links">
          {navItems.map((item) => (
            <SmoothAnchor key={item.href} href={item.href} tabIndex={isOpen ? 0 : -1} onClick={() => setIsOpen(false)}>
              <span>{item.label}</span>
              <i aria-hidden="true" />
            </SmoothAnchor>
          ))}
        </div>
        <div className="mobile-navigation-actions">
          <SmoothAnchor className="mobile-menu-primary" href="#download" tabIndex={isOpen ? 0 : -1} onClick={() => setIsOpen(false)}>Baixar o app</SmoothAnchor>
          <a className="mobile-menu-secondary" href={DRIVER_ANDROID_URL} tabIndex={isOpen ? 0 : -1} target="_blank" rel="noreferrer" onClick={() => setIsOpen(false)}>Sou motorista</a>
        </div>
      </nav>
    </div>
  );
}
