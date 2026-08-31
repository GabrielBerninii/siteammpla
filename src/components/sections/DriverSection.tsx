import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { DRIVER_ANDROID_URL } from "@/data/links";

export function DriverSection() {
  return (
    <section className="driver-section" aria-labelledby="driver-title">
      <Container className="driver-layout">
        <div className="driver-copy">
          <div className="eyebrow-row eyebrow-dark">
            <span>Aplicativo da AMMPLA</span>
            <span>Prefeitura de Petrolina</span>
          </div>

          <h2 id="driver-title">
            A Prefeitura convida quem dirige, a mover Petrolina.
          </h2>

          <p className="driver-lead">
            O AMMPLA MOB é o aplicativo oficial de mobilidade da Prefeitura de
            Petrolina, coordenado pela AMMPLA, a autarquia de mobilidade do
            município. Se você dirige carro, moto ou táxi, pode se cadastrar
            como condutor parceiro e atender as corridas da cidade pelo
            aplicativo — com registro reconhecido pelo poder público e
            atendimento feito aqui, na nossa cidade.
          </p>

          <Button
            href={DRIVER_ANDROID_URL}
            target="_blank"
            rel="noreferrer"
          >
            Quero ser condutor parceiro
          </Button>

          <p className="driver-microcopy">
            Pré-cadastro aberto. Você será avisado quando o aplicativo estiver
            no ar.
          </p>
        </div>

        <div
          className="driver-visual"
          role="img"
          aria-label="Celular do AMMPLA MOB com carro e moto credenciados"
        >
          <Image
            className="driver-phone"
            src="/assets/app/driver-phone.png"
            alt=""
            width={508}
            height={822}
            aria-hidden="true"
          />

          <Image
            className="driver-vehicles"
            src="/assets/vehicles/driver-vehicles.png"
            alt=""
            width={1214}
            height={1404}
            aria-hidden="true"
          />
        </div>
      </Container>

      <Image
        className="driver-wave"
        src="/assets/illustrations/vector.svg"
        alt=""
        width={1920}
        height={309}
        aria-hidden="true"
      />
    </section>
  );
}
