import { Container } from "@/components/ui/Layout";
import { SectionHead } from "@/components/ui/SectionHead";
import { CheckCircle } from "@/components/ui/Icons";
import { process } from "@/content/home";
import styles from "./Process.module.scss";

// um sinal pequeno por etapa: digitando, itens fechados, barra enchendo, no ar
const signs = [
  <span key="talk" className={styles.typing}>
    <i />
    <i />
    <i />
  </span>,
  <span key="proposal" className={styles.checks}>
    <CheckCircle size={26} />
    <CheckCircle size={26} />
    <CheckCircle size={26} />
  </span>,
  <span key="build" className={styles.progress}>
    <i />
  </span>,
  <span key="live" className={styles.live}>
    <i />
    No ar
  </span>,
];

/** As quatro etapas numa faixa baixa: cor, um sinal animado e uma frase. */
export function Process() {
  return (
    <section className={styles.section} aria-labelledby="processo-title">
      <Container>
        <SectionHead id="processo-title" title="Da ideia ao ar em quatro etapas." />
      </Container>
      <ol className={styles.steps}>
        {process.map((step, i) => (
          <li key={step.title} data-reveal data-reveal-delay={i * 90}>
            <div className={styles.sign} aria-hidden="true">
              {signs[i]}
            </div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
