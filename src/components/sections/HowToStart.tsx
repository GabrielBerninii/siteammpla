import { Container } from "@/components/layout/Container";
import { startSteps } from "@/data/content";

export function HowToStart() {
  return (
    <section className="section-shell how-to-start" id="como-comecar" aria-labelledby="start-title">
      <Container>
        <h2 id="start-title">Como começar</h2>
        <ol className="steps-grid">
          {startSteps.map((step) => (
            <li key={step.number}>
              <span style={{ background: `var(${step.colorToken})` }}>{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
