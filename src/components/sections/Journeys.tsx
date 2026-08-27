"use client";

import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { journeys } from "@/data/content";
import { useResponsiveAccordion } from "@/hooks/useResponsiveAccordion";

const journeyIcons = ["onibus", "transporte-escolar", "van", "corrida", "multa", "resolver-cidade"] as const;

export function Journeys() {
  const accordion = useResponsiveAccordion();

  return (
    <section className="section-shell journeys" id="para-voce" aria-labelledby="journeys-title">
      <Container>
        <header className="section-heading">
          <h2 id="journeys-title">Encontre a sua situação</h2>
          <p>Cada pessoa usa a cidade de um jeito. Veja o que muda no seu dia a dia — e quais serviços do aplicativo entram em cada caso.</p>
        </header>

        <div className="journey-grid">
          {journeys.map((journey, index) => {
            const isOpen = accordion.isExpanded(index);
            const panelId = `journey-panel-${index}`;

            return (
              <article className={`journey-card${isOpen ? " is-open" : ""}`} key={journey.title}>
                <h3 className="journey-card-heading">
                  <button type="button" aria-expanded={isOpen} aria-controls={panelId} disabled={accordion.isDesktop} onClick={() => accordion.toggle(index)}>
                    <span className="journey-icon" style={{ background: `var(${journey.colorToken})` }} aria-hidden="true">
                      <Image src={`/assets/icons/${journeyIcons[index]}.svg`} alt="" width={24} height={24} />
                    </span>
                    <span>{journey.title}</span>
                    <i className="collapsible-chevron" aria-hidden="true" />
                  </button>
                </h3>
                <div className="collapsible-content" id={panelId} aria-hidden={!isOpen} inert={!isOpen ? true : undefined}>
                  <div className="journey-details">
                    <div className="journey-details-inner">
                      <div className="journey-block journey-today">
                        <h4>Como é hoje</h4>
                        <p>{journey.today}</p>
                      </div>
                      <div className="journey-block">
                        <h4 style={{ color: `var(${journey.colorToken})` }}>No AMMPLA MOB</h4>
                        <p>{journey.inApp}</p>
                      </div>
                      <p className="journey-category">{journey.category}</p>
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
