import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { site } from "@/content/site";
import { LogoVideo } from "./LogoVideo";
import styles from "./CtaBand.module.scss";

type Props = { title?: React.ReactNode };

/** Fechamento das páginas: a logo se monta e o convite para conversar. Emenda com o footer. */
export function CtaBand({ title = "Conte o que você precisa resolver." }: Props) {
  return (
    <section className={styles.band} aria-labelledby="cta-title">
      <Container>
        <LogoVideo />
        <h2 id="cta-title">{title}</h2>
        <div className={styles.actions}>
          <Button href={site.whatsapp.href} external>
            Chamar no WhatsApp
          </Button>
          <Button href="/contatos" variant="ghost">
            Enviar por formulário
          </Button>
        </div>
      </Container>
    </section>
  );
}
