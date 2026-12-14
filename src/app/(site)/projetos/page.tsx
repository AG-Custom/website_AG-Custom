import type { Metadata } from "next";
import { Container } from "@/components/ui/Layout";
import { SectionHead } from "@/components/ui/SectionHead";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";
import { CtaBand } from "@/components/sections/CtaBand";
import { projects } from "@/content/projects";
import styles from "../pages.module.scss";

export const metadata: Metadata = {
  title: "Projetos",
  description:
    "Sistemas web, plataformas SaaS e sites desenvolvidos pela AG Custom: Ceci's Chicken, TopCar, AgroPulse, AG Clinical e mais.",
  alternates: { canonical: "/projetos" },
};

export default function ProjetosPage() {
  return (
    <>
      <div className={styles.pageTop}>
        <Container>
          <SectionHead
            as="h1"
            title="Projetos"
            lead="Cada um nasceu de uma necessidade real de negócio. Veja o que construímos e como cada solução funciona."
          />
        </Container>
        <ProjectShowcase projects={projects} headingLevel="h2" expanded />
      </div>
      <CtaBand />
    </>
  );
}
