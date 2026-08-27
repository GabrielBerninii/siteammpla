"use client";

import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { servicePoints } from "@/data/content";
import { useResponsiveAccordion } from "@/hooks/useResponsiveAccordion";

const pointImages = ["casa-motorista.png", "ammpla-sede-atual.png"] as const;

export function ServicePoints() {
  const accordion = useResponsiveAccordion();

  return (
    <section className="section-shell service-points" id="atendimento" aria-labelledby="points-title">
      <Container>
        <header className="section-heading">
          <h2 id="points-title">Tem gente para te ajudar <span>pessoalmente.</span></h2>
          <p>Não precisa resolver tudo sozinho no celular. Estes são os pontos onde a AMMPLA atende o cidadão.</p>
        </header>
        <div className="points-grid">
          {servicePoints.map((point, index) => {
            const isOpen = accordion.isExpanded(index);
            const panelId = `service-point-panel-${index}`;

            return (
              <article className={`point-card${isOpen ? " is-open" : ""}`} key={point.title}>
                <div className="point-heading">
                  <span className="point-icon" aria-hidden="true">
                    <Image src="/assets/icons/location-pin.svg" alt="" width={20} height={20} />
                  </span>
                  <div>
                    <h3>{point.title}</h3>
                    <p>{point.address}</p>
                  </div>
                </div>
                <div className="point-image">
                  <Image src={`/assets/locations/${pointImages[index]}`} alt={point.title} fill sizes="(min-width: 1000px) 628px, (min-width: 700px) 50vw, 100vw" />
                </div>
                <button className="point-toggle" type="button" aria-expanded={isOpen} aria-controls={panelId} disabled={accordion.isDesktop} onClick={() => accordion.toggle(index)}>
                  <span>{point.label}</span>
                  <i className="collapsible-chevron" aria-hidden="true" />
                </button>
                <div className="collapsible-content" id={panelId} aria-hidden={!isOpen} inert={!isOpen ? true : undefined}>
                  <div className="point-details">
                    <div className="point-details-inner">
                      <ul>
                        {point.items.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                      {(point.phone || point.email) ? (
                        <div className="point-contacts">
                          {point.phone ? <a href={point.phone.href}>Tel: {point.phone.display}</a> : null}
                          {point.email ? <a href={`mailto:${point.email}`}>Email: {point.email}</a> : null}
                        </div>
                      ) : null}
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
