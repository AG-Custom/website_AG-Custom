import { Plus } from "@/components/ui/Icons";
import { about } from "@/content/home";
import { stats } from "@/content/site";
import styles from "./About.module.scss";

/** Quem somos: título grande, números e, recolhidos, história, missão e valores. */
export function About() {
  const [, ...history] = about.paragraphs;

  return (
    <section id="sobre" className={styles.section} aria-labelledby="sobre-title">
      <div className={styles.stage}>
        <h2 id="sobre-title">{about.title}</h2>

        <dl className={styles.stats}>
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>

        <details className={styles.more}>
          <summary>
            Nossa história, missão e valores
            <Plus size={20} />
          </summary>
          <div className={styles.columns}>
            <div className={styles.history}>
              <p>{about.lead}</p>
              {history.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <dl className={styles.pillars}>
              {[...about.pillars, ...about.values].map((p) => (
                <div key={p.label}>
                  <dt>{p.label}</dt>
                  <dd>{p.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </details>
      </div>
    </section>
  );
}
