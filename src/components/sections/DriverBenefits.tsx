import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { driverBenefits } from "@/data/content";
import { DRIVER_WHATSAPP_URL } from "@/data/links";

const benefitIcons = ["cadastro-prefeitura", "carro-moto-taxi", "tarifa-regulada", "seguranca-acompanhada", "atendimento-presencial", "whatsapp"] as const;

export function DriverBenefits() {
  return (
    <section className="driver-benefits" aria-labelledby="benefits-title">
      <div className="benefits-banner">
        <Container>
          <p className="benefits-coming">Em breve</p>
          <h2 id="benefits-title">Rede de Benefícios para quem move a cidade.</h2>
          <p>A Prefeitura segue trabalhando para o petrolinense: em breve, os condutores parceiros do AMMPLA MOB contarão com uma rede de benefícios pensada para quem vive do volante. As novidades serão anunciadas nos canais oficiais.</p>
        </Container>
      </div>

      <Container className="benefit-grid">
        {driverBenefits.map((item, index) => (
          <article className="benefit-card" key={item.title}>
            <Image className="benefit-icon" src={`/assets/icons/${benefitIcons[index]}.svg`} alt="" width={24} height={24} />
            <h3>{item.title}</h3>
            {index === 5 ? (
              <p>
                Dúvidas e suporte pelo canal oficial da AMMPLA no WhatsApp:{" "}
                <a href={DRIVER_WHATSAPP_URL} target="_blank" rel="noreferrer">(87) 98182-7762</a>. Quem atende conhece a cidade e as suas regras.
              </p>
            ) : (
              <p>{item.description}</p>
            )}
          </article>
        ))}
      </Container>

      <div className="middle-signature">
        <strong>Prefeitura de Petrolina</strong>
        <i aria-hidden="true" />
        <strong>AMMPLA — Autarquia de Mobilidade</strong>
        <span>Com trabalho, a gente vive melhor.</span>
      </div>
    </section>
  );
}
