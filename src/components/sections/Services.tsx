import { Container } from "@/components/layout/Container";
import { services } from "@/data/content";

export function Services() {
  return (
    <section className="section-shell services" aria-labelledby="services-title">
      <Container>
        <header className="section-heading section-heading-centered">
          <h2 id="services-title">Tudo o que está dentro do aplicativo</h2>
          <p>Nove frentes de mobilidade sob comando municipal, reunidas numa tela só</p>
        </header>
        <div className="service-list">
          {[0, 1, 2].map((rowIndex) => (
            <div className={`service-row service-row-${rowIndex + 1}`} key={rowIndex}>
              {services.slice(rowIndex * 3, rowIndex * 3 + 3).map((service, index) => (
                <div className={`service-name service-group-${rowIndex + 1}`} key={service}>
                  <span>{service}</span>
                  {index !== 2 ? <i aria-hidden="true" /> : null}
                </div>
              ))}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
