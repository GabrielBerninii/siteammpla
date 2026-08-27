import { Container } from "@/components/layout/Container";
import { legalCards } from "@/data/content";

export function Institutional() {
  return (
    <section className="section-shell institutional" id="quem-faz" aria-labelledby="institutional-title">
      <Container>
        <h2 id="institutional-title">Não é um aplicativo com selo da Prefeitura. É o órgão de trânsito operando o próprio sistema.</h2>
        <div className="institutional-copy-grid">
          <p>
            O <strong>AMMPLA MOB</strong> é o aplicativo da <strong>AMMPLA — Autarquia Municipal de Mobilidade de Petrolina</strong>, órgão da Prefeitura, CNPJ 10.358.190/0001-77.
            <br /><br />
            Desenvolvimento e tecnologia do aplicativo por <strong>YAALOM Tecnologia</strong>, com operação da rede de benefícios pelo <strong>Grupo PAGE</strong>.
          </p>
          <p>
            A autarquia é designada <strong>Órgão Gestor de Transporte e Executivo de Trânsito</strong> do município — é ela que já responde pelo ônibus, pelo táxi, pela multa e pela sinalização.
            <br /><br />
            Opera o Centro Integrado de Comando e Controle <strong>24 horas por dia</strong>, com cerca de 100 câmeras monitorando o trânsito em tempo real.
          </p>
        </div>

        <div className="legal-grid">
          {legalCards.map((card) => (
            <article key={card.title}>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </article>
          ))}
        </div>

        <div className="institutional-closing">
          <h3>Com trabalho, a gente vive melhor.</h3>
          <p>O lema da Prefeitura de Petrolina aplicado à mobilidade diária: transporte que funciona de verdade é o que faz a cidade crescer e trabalhar.</p>
          <small>Fonte das atribuições e do CNPJ: portal oficial da AMMPLA e registro no Portal Nacional de Contratações Públicas.</small>
        </div>
      </Container>
    </section>
  );
}
