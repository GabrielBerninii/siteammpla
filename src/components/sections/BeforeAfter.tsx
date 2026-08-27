import { Container } from "@/components/layout/Container";
import { beforeAfterContent } from "@/data/content";

function ComparisonCard({
  eyebrow,
  title,
  items,
  variant,
}: {
  eyebrow: string;
  title: string;
  items: readonly string[];
  variant: "before" | "after";
}) {
  return (
    <article className={`comparison-card comparison-${variant}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}

export function BeforeAfter() {
  return (
    <section className="section-shell before-after" id="o-que-muda" aria-labelledby="before-after-title">
      <Container>
        <header className="section-heading section-heading-wide">
          <h2 id="before-after-title">
            {beforeAfterContent.title} <span>{beforeAfterContent.titleAccent}</span>
          </h2>
          <p>{beforeAfterContent.description}</p>
        </header>

        <div className="comparison-grid">
          <ComparisonCard {...beforeAfterContent.before} variant="before" />
          <div className="comparison-arrow" aria-hidden="true" />
          <ComparisonCard {...beforeAfterContent.after} variant="after" />
        </div>

        <p className="comparison-closing">{beforeAfterContent.closing}</p>
      </Container>
    </section>
  );
}
