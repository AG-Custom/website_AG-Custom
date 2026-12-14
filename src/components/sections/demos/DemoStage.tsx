"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PedidosDemo } from "./PedidosDemo";
import { FinanceiroDemo } from "./FinanceiroDemo";
import { AgendaDemo } from "./AgendaDemo";
import styles from "./demos.module.scss";

const tabs = [
  {
    id: "pedidos",
    label: "Pedidos",
    hint: "Faça um pedido e acompanhe pelo painel da loja. Depois, marque um produto como esgotado.",
    Demo: PedidosDemo,
  },
  {
    id: "financeiro",
    label: "Financeiro",
    hint: "Pague uma conta, concilie com o banco e veja o saldo mudar.",
    Demo: FinanceiroDemo,
  },
  {
    id: "agenda",
    label: "Agenda",
    hint: "Marque um horário, atenda o paciente e receba a consulta.",
    Demo: AgendaDemo,
  },
] as const;

/**
 * Palco das demonstrações: três mini-sistemas clicáveis, inspirados em projetos reais
 * (Ceci's, AgroPulse e AG Clinical) e com dados fictícios (content/demos.ts).
 * Abas no padrão WAI-ARIA; a aba ativa é marcada pela barra da logo, que desliza.
 */
export function DemoStage() {
  const [active, setActive] = useState(0);
  // trocar a chave remonta a demo com os dados iniciais
  const [runs, setRuns] = useState(tabs.map(() => 0));
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [bar, setBar] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const update = () => {
      const el = tabRefs.current[active];
      if (el) setBar({ left: el.offsetLeft + 18, width: Math.max(0, el.offsetWidth - 36) });
    };
    update();
    // a largura das abas também muda quando a fonte termina de carregar
    const observer = new ResizeObserver(update);
    tabRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [active]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = tabs.length - 1;
    const targets: Record<string, number> = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    const next = targets[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <>
      <div className={styles.stage} data-demo={tabs[active].id}>
        <Image src="/demo/cecis-mesa.webp" alt="" fill priority sizes="100vw" className={styles.photo} />

        <div className={styles.tabs} role="tablist" aria-label="Demonstrações" onKeyDown={onKeyDown}>
          {tabs.map((tab, i) => (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`demo-aba-${tab.id}`}
              aria-selected={i === active}
              aria-controls={`demo-${tab.id}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
            >
              {tab.label}
            </button>
          ))}
          <i aria-hidden="true" style={bar} />
        </div>

        {tabs.map(({ id, Demo }, i) => (
          <div
            key={id}
            role="tabpanel"
            id={`demo-${id}`}
            aria-labelledby={`demo-aba-${id}`}
            hidden={i !== active}
            className={styles.panel}
          >
            <Demo key={runs[i]} />
          </div>
        ))}
      </div>
      <div className={styles.note}>
        <p>{tabs[active].hint}</p>
        <p>
          Os dados são fictícios.{" "}
          <button type="button" onClick={() => setRuns((r) => r.map((n, i) => (i === active ? n + 1 : n)))}>
            Recomeçar
          </button>
        </p>
      </div>
    </>
  );
}
