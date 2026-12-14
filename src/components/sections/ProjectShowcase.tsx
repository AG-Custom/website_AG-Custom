import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { Container } from "@/components/ui/Layout";
import type { Project } from "@/content/projects";
import styles from "./ProjectShowcase.module.scss";

type Props = {
  projects: Project[];
  headingLevel?: "h2" | "h3";
  /** Na página de projetos, as linhas da lista também viram cartões com imagem. */
  expanded?: boolean;
};

const colors = (p: Project) => ({ "--bg": p.surface.bg, "--ink": p.surface.ink }) as React.CSSProperties;

/**
 * Vitrine em três tamanhos, conforme `layout` em content/projects.ts:
 * bloco grande com a foto da marca, cartão na cor da marca e lista simples.
 */
export function ProjectShowcase({ projects, headingLevel: Heading = "h3", expanded }: Props) {
  const covers = projects.filter((p) => p.layout === "cover");
  const tiles = projects.filter((p) => p.layout === "tile" || (expanded && p.layout === "row"));
  const rows = expanded ? [] : projects.filter((p) => p.layout === "row");

  return (
    <>
      <div className={styles.blocks}>
        {covers.map((p, i) => {
          const cover = p.images.cover;
          return (
            <Link key={p.slug} href={`/projetos/${p.slug}`} className={styles.cover} style={colors(p)}>
              <Image
                src={cover?.src ?? p.images.desktop}
                alt={cover?.alt ?? p.images.alt}
                fill
                // a altura manda no corte: no celular a foto é bem mais larga que o bloco
                sizes="(min-width: 768px) 110vw, 300vw"
                priority={expanded && i === 0}
                className={clsx(styles.photo, cover?.raised && styles.raised)}
              />
              <div className={styles.caption}>
                <p className={styles.category}>{p.category}</p>
                <Heading className={styles.coverName}>{p.name}</Heading>
                <p>{p.tagline}</p>
                <span className={styles.more}>Ver o projeto</span>
              </div>
            </Link>
          );
        })}

        <div className={styles.tiles}>
          {tiles.map((p) => (
            <Link key={p.slug} href={`/projetos/${p.slug}`} className={styles.tile} style={colors(p)}>
              <div>
                <Heading className={styles.tileName}>{p.name}</Heading>
                <p>{p.tagline}</p>
              </div>
              <div className={styles.screen}>
                <Image src={p.images.desktop} alt={p.images.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {rows.length > 0 && (
        <Container>
          <ul className={styles.rows}>
            {rows.map((p) => (
              <li key={p.slug}>
                <Link href={`/projetos/${p.slug}`}>
                  <Heading className={styles.rowName}>{p.name}</Heading>
                  <span>{p.category}</span>
                  <span>{p.year}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      )}
    </>
  );
}
