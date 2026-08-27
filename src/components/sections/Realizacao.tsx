import Image from "next/image";
import { Container } from "@/components/layout/Container";

export function Realizacao() {
  return (
    <section className="realizacao" aria-labelledby="realizacao-title">
      <Container className="realizacao-inner">
        <h2 className="eyebrow" id="realizacao-title">
          Realização
        </h2>
        <div className="institutional-brands">
          <Image src="/assets/logos/ammpla-realizacao.svg" alt="AMMPLA" width={200} height={56} style={{ height: "auto" }} />
          <span className="brand-divider" aria-hidden="true" />
          <Image src="/assets/logos/petrolina-realizacao.svg" alt="Prefeitura de Petrolina" width={200} height={69} style={{ height: "auto" }} />
        </div>
      </Container>
    </section>
  );
}
