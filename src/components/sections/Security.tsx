import { Container } from "@/components/layout/Container";
import { securityItems } from "@/data/content";

export function Security() {
  return (
    <section className="section-shell security" id="seguranca" aria-labelledby="security-title">
      <Container>
        <header className="section-heading">
          <h2 id="security-title">Segurança que tem estrutura por trás</h2>
          <p>Não é promessa de aplicativo. É a estrutura que o município já opera, agora ligada ao seu celular.</p>
        </header>
        <div className="security-grid">
          {securityItems.map((item) => (
            <article className="security-item" key={item.title}>
              <span aria-hidden="true" />
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="source-note">Fonte do dado do CICC: balanço de 2025 da AMMPLA publicado no site da Prefeitura de Petrolina.</p>
      </Container>
    </section>
  );
}
