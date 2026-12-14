import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Container, Tag } from "@/components/ui/Layout";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { ArrowRight } from "@/components/ui/Icons";
import { CtaBand } from "@/components/sections/CtaBand";
import { getNextProject, getProject, projects } from "@/content/projects";
import styles from "./case.module.scss";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name} — ${project.category}`,
    description: project.summary,
    alternates: { canonical: `/projetos/${project.slug}` },
    openGraph: { images: [{ url: project.images.desktop, width: 2400, height: 1500 }] },
  };
}

export default async function CasePage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = getNextProject(project.slug);
  const colors = { "--bg": project.surface.bg, "--ink": project.surface.ink } as React.CSSProperties;
  const nextColors = { "--bg": next.surface.bg, "--ink": next.surface.ink } as React.CSSProperties;

  return (
    <>
      <article>
        <header className={styles.top}>
          <Container>
            <Link href="/projetos" className={styles.back}>
              Todos os projetos
            </Link>
            <div className={styles.headGrid}>
              <h1 className={styles.title}>{project.name}</h1>
              <div className={styles.lead}>
                <p>{project.tagline}</p>
                {project.url && (
                  <Button href={project.url} external>
                    Visitar o site
                  </Button>
                )}
              </div>
            </div>
          </Container>
        </header>

        <div className={styles.stage} style={colors}>
          <MediaFrame
            src={project.images.desktop}
            alt={project.images.alt}
            priority
            sizes="(min-width: 1280px) 1100px, 92vw"
            className={styles.desktop}
          />
          <MediaFrame
            src={project.images.mobile}
            alt={`${project.name} no celular`}
            device="phone"
            sizes="(min-width: 768px) 260px, 40vw"
            className={styles.phone}
          />
        </div>
        {project.demoData && (
          <p className={styles.note}>Telas do sistema com dados de demonstração.</p>
        )}

        <Container>
          <div className={styles.body}>
            <section aria-labelledby="visao-geral">
              <h2 id="visao-geral" className="visually-hidden">
                Visão geral
              </h2>
              <p className={styles.summary}>{project.summary}</p>
              <dl className={styles.facts}>
                <div>
                  <dt>Tipo</dt>
                  <dd>{project.kind}</dd>
                </div>
                <div>
                  <dt>Ano</dt>
                  <dd>{project.year}</dd>
                </div>
                <div>
                  <dt>Nosso papel</dt>
                  <dd>Design e desenvolvimento</dd>
                </div>
              </dl>
            </section>

            <section aria-labelledby="funcionalidades">
              <h2 id="funcionalidades" className={styles.label}>
                O que ele faz
              </h2>
              <ul className={styles.features}>
                {project.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <h2 className={styles.label}>Tecnologias</h2>
              <ul className={styles.tags}>
                {project.stack.map((s) => (
                  <li key={s}>
                    <Tag>{s}</Tag>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </Container>

        {project.images.gallery?.map((shot) => (
          <figure key={shot.src} className={styles.shot}>
            <div className={styles.shotStage} style={colors}>
              <MediaFrame src={shot.src} alt={shot.alt} sizes="(min-width: 1280px) 1100px, 92vw" />
            </div>
            <figcaption>{shot.caption}</figcaption>
          </figure>
        ))}
      </article>

      <nav aria-label="Próximo projeto" className={styles.next}>
        <Link href={`/projetos/${next.slug}`} className={styles.nextLink} style={nextColors}>
          <span>Próximo projeto</span>
          <span className={styles.nextName}>
            {next.name} <ArrowRight size={40} />
          </span>
        </Link>
      </nav>

      <CtaBand title="Quer um sistema com a cara do seu negócio?" />
    </>
  );
}
