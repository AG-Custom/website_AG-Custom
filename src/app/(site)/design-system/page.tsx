import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container, Tag } from "@/components/ui/Layout";
import { SectionHead } from "@/components/ui/SectionHead";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Logo } from "@/components/ui/Logo";
import { FaqList } from "@/components/sections/Faq";
import { projects } from "@/content/projects";
import pageStyles from "../pages.module.scss";
import styles from "./ds.module.scss";

export const metadata: Metadata = {
  title: "Design System",
  robots: { index: false, follow: false },
};

const colors = [
  ["--color-bg", "Fundo"],
  ["--color-surface-raised", "Fundo de apoio"],
  ["--color-border", "Fios"],
  ["--color-text", "Texto"],
  ["--color-text-muted", "Texto secundário"],
  ["--color-accent", "Barra da logo, hover e foco"],
  ["--color-night", "Faixa de fechamento"],
  ["--color-success", "Sucesso"],
];

const type = [
  ["--text-display", "Display", "Topo da home"],
  ["--text-h1", "H1", "Título de página"],
  ["--text-h2", "H2", "Título de seção"],
  ["--text-h3", "H3", "Título de card"],
  ["--text-lg", "Lead", "Texto de apoio com mais destaque."],
  ["--text-base", "Corpo", "Texto corrido em Host Grotesk, entrelinha 1.5."],
  ["--text-sm", "Pequeno", "Legendas e textos auxiliares."],
];

export default function DesignSystemPage() {
  const sample = projects[0];
  return (
    <div className={pageStyles.pageTop}>
      <Container>
        <SectionHead
          as="h1"
          title="Design system"
          lead="Tema claro do site institucional. Tokens em src/styles/tokens.scss e componentes em src/components/ui. Especificação completa em docs/design-system.md."
        />

        <section className={styles.block}>
          <h2 className={styles.h}>Cor</h2>
          <div className={styles.swatches}>
            {colors.map(([token, label]) => (
              <div key={token} className={styles.swatch}>
                <span className={styles.chip} style={{ background: `var(${token})` }} />
                <strong>{label}</strong>
                <code>{token}</code>
              </div>
            ))}
          </div>
          <p className={styles.note}>
            O violeta vem das barras da logo. Ele marca a aba ativa, o hover e o foco, e nunca colore
            palavras de um título. A cor forte das telas vem dos projetos dos clientes.
          </p>
        </section>

        <section className={styles.block}>
          <h2 className={styles.h}>Vidro claro</h2>
          <p className={styles.note}>
            Mixin <code>@include glass($level)</code>. Só na navegação e sobre foto ou cor, onde ele tem o
            que refletir. Sobre branco, use fios ou o fundo de apoio. Com &ldquo;reduzir
            transparência&rdquo; ativo no sistema, o vidro fica quase opaco.
          </p>
          <div className={styles.glassStage}>
            <div className={styles.glassSubtle}>
              <strong>subtle</strong>
              <code>detalhes</code>
            </div>
            <div className={styles.glassBase}>
              <strong>base</strong>
              <code>legendas e demonstrações</code>
            </div>
            <div className={styles.glassStrong}>
              <strong>strong</strong>
              <code>menu e abas</code>
            </div>
          </div>
        </section>

        <section className={styles.block}>
          <h2 className={styles.h}>Tipografia</h2>
          <p className={styles.note}>
            Uma família só, Host Grotesk (licença aberta): 400 no texto e 500 nos títulos e botões. A
            hierarquia vem do tamanho.
          </p>
          <div className={styles.typeList}>
            {type.map(([token, label, text], i) => (
              <div key={token} className={styles.typeRow}>
                <code>
                  {label} · {token}
                </code>
                <p
                  style={{
                    fontSize: `var(${token})`,
                    fontFamily: i < 4 ? "var(--font-display)" : "var(--font-body)",
                    letterSpacing: i < 2 ? "var(--tracking-tight)" : undefined,
                    lineHeight: i < 4 ? 1.1 : undefined,
                  }}
                >
                  {text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.block}>
          <h2 className={styles.h}>Botões</h2>
          <div className={styles.row}>
            <Button href="#">Primary</Button>
            <Button href="#" variant="secondary">
              Secondary
            </Button>
            <Button href="#" variant="ghost">
              Ghost
            </Button>
            <Button disabled>Desabilitado</Button>
          </div>
        </section>

        <section className={styles.block}>
          <h2 className={styles.h}>Tags e marca</h2>
          <div className={styles.row}>
            <Tag>Vue 3</Tag>
            <Tag>.NET 10</Tag>
          </div>
          <div className={styles.row}>
            <Logo size={48} />
            <span style={{ color: "var(--color-text-muted)" }}>
              <Logo size={32} />
            </span>
          </div>
        </section>

        <section className={styles.block}>
          <h2 className={styles.h}>MediaFrame</h2>
          <div className={styles.media}>
            <MediaFrame src={sample.images.desktop} alt="" sizes="60vw" />
            <div className={styles.phone}>
              <MediaFrame src={sample.images.mobile} alt="" device="phone" sizes="200px" />
            </div>
          </div>
        </section>

        <section className={styles.block}>
          <h2 className={styles.h}>Cabeçalho de seção</h2>
          <SectionHead title="Título da seção." lead="Apoio curto, à direita no desktop." />
        </section>

        <section className={styles.block}>
          <h2 className={styles.h}>Acordeão (FAQ)</h2>
          <FaqList limit={2} />
        </section>
      </Container>
    </div>
  );
}
