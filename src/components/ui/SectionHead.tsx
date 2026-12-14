import type { ReactNode } from "react";
import styles from "./SectionHead.module.scss";

type Props = {
  title: ReactNode;
  lead?: ReactNode;
  aside?: ReactNode;
  id?: string;
  as?: "h1" | "h2";
};

/** Abertura de seção do site: título grande à esquerda, apoio curto à direita. */
export function SectionHead({ title, lead, aside, id, as: Heading = "h2" }: Props) {
  return (
    <header className={styles.head}>
      <Heading id={id} className={Heading === "h1" ? styles.page : styles.title}>
        {title}
      </Heading>
      {(lead || aside) && (
        <div className={styles.aside}>
          {lead && <p>{lead}</p>}
          {aside}
        </div>
      )}
    </header>
  );
}
