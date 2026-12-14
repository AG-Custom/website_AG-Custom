import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { SectionHead } from "@/components/ui/SectionHead";
import { servicePaths } from "@/content/home";
import { formatPrice, oferta } from "@/content/oferta";
import styles from "./Services.module.scss";

/** Dois caminhos: sistema sob medida (principal) ou site com mensalidade fixa. */
export function Services() {
  const { system, website } = servicePaths;
  return (
    <section id="servicos" className={styles.section} aria-labelledby="servicos-title">
      <Container>
        <SectionHead
          id="servicos-title"
          title="Do que você precisa agora?"
          lead="Sistemas e aplicativos têm proposta conforme o escopo. Sites têm preço fechado."
        />
      </Container>

      <div className={styles.paths}>
        <div className={styles.path}>
          <h3>{system.title}</h3>
          <p>{system.text}</p>
          <Button href="/contatos">Conversar sobre um sistema</Button>
          <ul>
            {system.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className={styles.path}>
          <h3>{website.title}</h3>
          <p className={styles.price}>
            {formatPrice(oferta.price)} <small>por mês</small>
          </p>
          <p>{website.text}</p>
          <Button href="/site-essencial" variant="ghost">
            Conhecer o Site Essencial
          </Button>
          <ul>
            {website.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
