import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { footerLinks } from "@/data/content";
import { INSTAGRAM_URL, OFFICIAL_PORTAL_URL, OMBUDSMAN_URL } from "@/data/links";
import { SmoothAnchor } from "@/components/ui/SmoothAnchor";

const finalChannels = [
  { label: "Portal Oficial", href: OFFICIAL_PORTAL_URL },
  { label: "Ouvidoria", href: OMBUDSMAN_URL },
  { label: "Instagram", href: INSTAGRAM_URL },
] as const;

export function Footer() {
  return (
    <footer className="footer">
      <Container>
        <div className="footer-grid">
          <div className="footer-brand">
            <Image className="footer-brand-logo" src="/assets/logos/ammpla-mob-color.svg" alt="AMMPLA MOB" width={140} height={97} style={{ height: "auto" }} />
            <p>Aplicativo da AMMPLA — Autarquia Municipal de Mobilidade de Petrolina, órgão gestor de transporte e executivo de trânsito do município.</p>
          </div>
          <nav aria-label="No aplicativo">
            <h2>No aplicativo</h2>
            {footerLinks.map((link) => <SmoothAnchor href={link.href} key={link.href}>{link.label}</SmoothAnchor>)}
          </nav>
          <div className="footer-contact">
            <h2>AMMPLA</h2>
            <small>Telefones oficiais:</small>
            <a href="tel:+558739837124">(87) 3983-7124 (Sede)</a>
            <a href="tel:+558738618349">(87) 3861-8349 (Expresso Cidadão)</a>
            <small>Canais de E-mail:</small>
            <a href="mailto:ammpla.pe@gmail.com">ammpla.pe@gmail.com</a>
            <a href="mailto:ammplaexpresso@gmail.com">ammplaexpresso@gmail.com</a>
          </div>
        </div>
        <div className="footer-base">
          <p>Rua Félix Pinto, s/n — Centro, Petrolina-PE, em frente ao Estádio Paulo Coelho · CEP 56304-460.</p>
          <p>Atendimento de segunda a sexta, das 7h às 13h.</p>
          <p>© 2026 AMMPLA · Prefeitura de Petrolina. Em situação de risco imediato, acione a Polícia Militar pelo 190 ou o SAMU pelo 192.</p>
          <div className="footer-channels">
            {finalChannels.map((channel) =>
              channel.href ? <a href={channel.href} key={channel.label}>{channel.label}</a> : <span key={channel.label} title="Link oficial pendente">{channel.label}</span>
            )}
          </div>
        </div>
      </Container>
    </footer>
  );
}
