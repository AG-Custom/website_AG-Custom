import type { Metadata } from "next";
import { Container } from "@/components/ui/Layout";
import { SectionHead } from "@/components/ui/SectionHead";
import { site } from "@/content/site";
import { ContactForm } from "./ContactForm";
import pageStyles from "../pages.module.scss";
import styles from "./contatos.module.scss";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a AG Custom pelo WhatsApp, e-mail ou formulário. Respondemos rápido, direto com quem vai desenvolver o seu projeto.",
  alternates: { canonical: "/contatos" },
};

const channels = [
  { label: "WhatsApp", value: site.whatsapp.display, href: site.whatsapp.href, external: true },
  { label: "E-mail", value: site.email, href: `mailto:${site.email}` },
  {
    label: "Instagram",
    value: site.social.instagram.handle,
    href: site.social.instagram.href,
    external: true,
  },
  { label: "GitHub", value: site.social.github.handle, href: site.social.github.href, external: true },
];

export default function ContatosPage() {
  return (
    <div className={`${pageStyles.pageTop} ${styles.page}`}>
      <Container>
        <SectionHead
          as="h1"
          title="Vamos conversar sobre o seu projeto."
          lead="Conte sua ideia ou necessidade. Quem responde é quem vai desenvolver."
        />

        <div className={styles.grid}>
          <aside aria-label="Canais de contato">
            <ul className={styles.channels}>
              {channels.map((c) => (
                <li key={c.label}>
                  <a href={c.href} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    <span>{c.label}</span>
                    <strong>{c.value}</strong>
                  </a>
                </li>
              ))}
            </ul>
            <p className={styles.location}>
              {site.city}, {site.state}. Atendemos todo o Brasil.
            </p>
          </aside>

          <div className={styles.formCard}>
            <h2 className={styles.formTitle}>Envie uma mensagem</h2>
            <p className={styles.formText}>
              Respondemos o mais rápido possível pelo e-mail ou telefone informado.
            </p>
            <ContactForm />
          </div>
        </div>
      </Container>
    </div>
  );
}
