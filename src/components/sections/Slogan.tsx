import Image from "next/image";
import { Container } from "@/components/layout/Container";

export function Slogan() {
  return (
    <section className="section-shell slogan" aria-labelledby="slogan-title">
      <Container>
        <h2 id="slogan-title">Petrolina não precisa de mais um aplicativo.</h2>
        <p>Precisa de um só, que resolva o que hoje está espalhado — e que responda diretamente a quem já é responsável pela mobilidade da cidade.</p>
        <div className="slogan-brands">
          <Image src="/assets/logos/ammpla-dark.svg" alt="AMMPLA" width={220} height={53} style={{ width: "auto", height: "auto" }} />
          <span aria-hidden="true" />
          <Image src="/assets/logos/petrolina-color.svg" alt="Prefeitura de Petrolina" width={220} height={75} style={{ width: "auto", height: "auto" }} />
        </div>
      </Container>
    </section>
  );
}
