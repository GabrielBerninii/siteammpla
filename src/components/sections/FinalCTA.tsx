import { Container } from "@/components/layout/Container";
import { StoreBadge } from "@/components/ui/StoreBadge";
import { APP_STORE_URL, DRIVER_ANDROID_URL, PASSENGER_ANDROID_URL } from "@/data/links";

export function FinalCTA() {
  return (
    <section className="section-shell final-cta" id="cta-final" aria-labelledby="final-cta-title">
      <Container>
        <header>
          <h2 id="final-cta-title">Baixe agora e comece a usar</h2>
          <p>Gratuito. Um download, um cadastro, nove serviços integrados de mobilidade de Petrolina.</p>
        </header>
        <div className="final-download-grid">
          <StoreBadge label="Baixar para Android" href={PASSENGER_ANDROID_URL} variant="light" />
          <StoreBadge label="Baixar para iPhone" href={APP_STORE_URL} pending variant="light" />
        </div>
        <div className="final-driver-download">
          <p>Você dirige em Petrolina?</p>
          <h3>Baixe o Ammpla Mob — Motorista</h3>
          <StoreBadge label="Baixar o AMMPLA MOB Motorista para Android" href={DRIVER_ANDROID_URL} variant="light" />
        </div>
      </Container>
    </section>
  );
}
