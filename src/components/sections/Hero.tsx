import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { campaignHighlights, heroContent } from "@/data/content";

export function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <Container className="hero-grid">
        <div className="hero-copy">
          <div className="eyebrow-row" aria-label="Aplicativo da AMMPLA — Prefeitura de Petrolina">
            <span>Aplicativo da AMMPLA</span>
            <span>Prefeitura de Petrolina</span>
          </div>
          <h1 id="hero-title">{heroContent.title}</h1>
          <p className="hero-lead">{heroContent.description}</p>
          <Button className="hero-mobile-cta" href="#download" variant="accent">
            Baixar agora
          </Button>

          <div className="highlight-scroller" aria-label="Destaques do AMMPLA MOB">
            <div className="highlight-row">
              {campaignHighlights.map((item) => (
                <article className="highlight" key={item.title}>
                  <h2 style={{ color: `var(${item.colorToken})` }}>{item.title}</h2>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <Image className="hero-phone-image" src="/assets/app/passenger-phone.png" alt="Tela inicial do aplicativo AMMPLA MOB" width={678} height={1018} style={{ height: "auto" }} priority />
      </Container>
      <div className="color-rule" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
    </section>
  );
}
