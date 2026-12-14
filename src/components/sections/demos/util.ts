import { useCallback, useRef } from "react";

const formatter = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
export const brl = (value: number) => formatter.format(value);

/**
 * Ações que fazem o próprio botão sumir (ex.: "Conciliar" vira "Conferido") derrubariam o
 * foco do teclado para o <body>. `keepFocus` leva o foco ao próximo botão do mesmo cartão
 * ou, se não houver, da mesma demonstração.
 */
export function useKeepFocus<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const keepFocus = useCallback(() => {
    requestAnimationFrame(() => {
      const current = document.activeElement as HTMLButtonElement | null;
      if (current && current !== (document.body as HTMLElement) && !current.disabled) return;
      const next = "button:not(:disabled)";
      const card = ref.current;
      const target =
        card?.querySelector<HTMLElement>(next) ??
        card?.closest("[role=tabpanel]")?.querySelector<HTMLElement>(next);
      target?.focus({ preventScroll: true });
    });
  }, []);
  return [ref, keepFocus] as const;
}
