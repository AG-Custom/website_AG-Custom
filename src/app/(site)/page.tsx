import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { SectionHead } from "@/components/ui/SectionHead";
import { Hero } from "@/components/sections/Hero";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { About } from "@/components/sections/About";
import { FaqChat } from "@/components/sections/FaqChat";
import { CtaBand } from "@/components/sections/CtaBand";
import { projects } from "@/content/projects";
import styles from "./pages.module.scss";

export default function Home() {
  return (
    <>
      <Hero />

      <section id="projetos" className={styles.section} aria-labelledby="projetos-title">
        <Container>
          <SectionHead
            id="projetos-title"
            title="Trabalho que já está na rua."
            lead="Sistemas, plataformas e sites que fazem parte da rotina dos nossos clientes."
            aside={
              <Button href="/projetos" variant="ghost">
                Todos os {projects.length} projetos
              </Button>
            }
          />
        </Container>
        <ProjectShowcase projects={projects} />
      </section>

      <Services />
      <Process />
      <About />

      <FaqChat />

      <CtaBand />
    </>
  );
}
