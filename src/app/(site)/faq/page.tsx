import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { FaqList } from "@/components/sections/Faq";
import { CtaBand } from "@/components/sections/CtaBand";
import { faq } from "@/content/home";
import { site } from "@/content/site";
import styles from "../pages.module.scss";

export const metadata: Metadata = {
  title: "Perguntas frequentes",
  description: "Prazos, valores, manutenção e hospedagem: respostas rápidas sobre como a AG Custom trabalha.",
  alternates: { canonical: "/faq" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function FaqPage() {
  return (
    <>
      <div className={styles.pageTop}>
        <Container>
          <div className={styles.split}>
            <div className={styles.splitHead}>
              <h1>Perguntas frequentes</h1>
              <p>Não encontrou sua dúvida? Quem responde no WhatsApp é quem desenvolve.</p>
              <Button href={site.whatsapp.href} external variant="ghost">
                Perguntar no WhatsApp
              </Button>
            </div>
            <FaqList />
          </div>
        </Container>
      </div>
      <CtaBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
