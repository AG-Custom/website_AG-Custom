import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { DemoStage } from "./demos/DemoStage";
import styles from "./Hero.module.scss";

/** Topo da home: o que fazemos em uma frase e, logo abaixo, três sistemas para experimentar. */
export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <Container>
        <div className={styles.copy}>
          <h1 id="hero-title" className={styles.title}>
            Sistemas feitos para a rotina do seu negócio.
          </h1>
          <div>
            <p className={styles.lead}>
              Pedidos, agenda, estoque, financeiro. Desenhamos e programamos do zero, e você fala direto com
              quem desenvolve.
            </p>
            <div className={styles.actions}>
              <Button href="/contatos">Começar um projeto</Button>
              <Button href="/projetos" variant="ghost">
                Ver projetos
              </Button>
            </div>
          </div>
        </div>
      </Container>

      <DemoStage />
    </section>
  );
}
