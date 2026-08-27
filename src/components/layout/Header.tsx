import Image from "next/image";
import { navItems } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { SmoothAnchor } from "@/components/ui/SmoothAnchor";

export function Header() {
  return (
    <header className="site-header">
      <SmoothAnchor className="brand-link" href="#inicio" aria-label="AMMPLA MOB — início">
        <Image className="header-brand-logo" src="/assets/logos/ammpla-mob-white.svg" alt="AMMPLA MOB" width={120} height={68} style={{ height: "auto" }} priority />
      </SmoothAnchor>

      <nav className="desktop-nav" aria-label="Navegação principal">
        {navItems.map((item) => (
          <SmoothAnchor key={item.href} href={item.href}>
            {item.label}
          </SmoothAnchor>
        ))}
      </nav>

      <div className="header-actions">
        <Button className="header-download" href="#download" variant="light">
          Baixar Agora
        </Button>
        <MobileMenu />
      </div>
    </header>
  );
}
