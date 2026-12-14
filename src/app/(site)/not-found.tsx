import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { SectionHead } from "@/components/ui/SectionHead";
import styles from "./pages.module.scss";

export default function NotFound() {
  return (
    <div className={`${styles.pageTop} ${styles.pageBottom}`}>
      <Container>
        <SectionHead
          as="h1"
          title="Esta página não existe."
          lead="O endereço pode ter mudado. Volte ao início ou veja os nossos projetos."
          aside={
            <div className={styles.actions}>
              <Button href="/">Voltar ao início</Button>
              <Button href="/projetos" variant="ghost">
                Ver projetos
              </Button>
            </div>
          }
        />
      </Container>
    </div>
  );
}
