"use client";

import { Container } from "@/components/layout/Container";
import { faqItems } from "@/data/content";
import { useResponsiveAccordion } from "@/hooks/useResponsiveAccordion";

export function FAQ() {
  const accordion = useResponsiveAccordion(Number.MAX_SAFE_INTEGER);

  return (
    <section className="section-shell faq" id="duvidas" aria-labelledby="faq-title">
      <Container>
        <h2 id="faq-title">Perguntas Frequentes</h2>
        <div className="faq-grid">
          {faqItems.map((item, index) => {
            const isOpen = accordion.isExpanded(index);
            const panelId = `faq-panel-${index}`;
            return (
              <article className={`faq-item${isOpen ? " is-open" : ""}`} key={item.question}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => accordion.toggle(index)}
                  >
                    <span>{item.question}</span>
                    <i aria-hidden="true" />
                  </button>
                </h3>
                <div className="collapsible-content" id={panelId} aria-hidden={!isOpen} inert={!isOpen ? true : undefined}>
                  <div className="faq-answer">
                    <div className="faq-answer-inner">
                      <p>{item.answer ?? "Informação em validação pela AMMPLA. A resposta será publicada após confirmação oficial."}</p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
