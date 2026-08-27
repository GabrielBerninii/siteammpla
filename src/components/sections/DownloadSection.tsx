import { Container } from "@/components/layout/Container";
import { StoreBadge } from "@/components/ui/StoreBadge";
import { APP_STORE_URL, DRIVER_ANDROID_URL, PASSENGER_ANDROID_URL } from "@/data/links";

export function DownloadSection() {
  return (
    <section className="download-section" id="download" aria-labelledby="download-title">
      <Container>
        <h2 className="sr-only" id="download-title">
          Baixe o AMMPLA MOB
        </h2>
        <div className="download-grid">
          <StoreBadge label="Baixar para Android" href={PASSENGER_ANDROID_URL} />
          <StoreBadge label="Baixar para iPhone" href={APP_STORE_URL} pending />
        </div>
        <div className="driver-download">
          <p>Você dirige em Petrolina?</p>
          <h3>Baixe o Ammpla Mob — Motorista</h3>
          <StoreBadge href={DRIVER_ANDROID_URL} hideLabel label="Baixar o AMMPLA MOB Motorista para Android" />
        </div>
      </Container>
    </section>
  );
}
