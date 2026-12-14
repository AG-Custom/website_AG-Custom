import clsx from "clsx";
import styles from "./demos.module.scss";

type SegmentsProps<T extends string> = {
  label: string;
  options: readonly { value: T; label: string; count?: number }[];
  value: T;
  onChange: (value: T) => void;
};

/** Grupo de opções exclusivas: troca de tela, filtro ou escolha dentro de um cartão. */
export function Segments<T extends string>({ label, options, value, onChange }: SegmentsProps<T>) {
  return (
    <div className={styles.segments} role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
          {o.label}
          {!!o.count && <b>{o.count}</b>}
        </button>
      ))}
    </div>
  );
}

/** Transforma uma lista de textos em opções do Segments. */
export const asOptions = <T extends string>(list: readonly T[]) => list.map((v) => ({ value: v, label: v }));

/** Números do topo do painel. */
export function Stats({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className={styles.stats}>
      {items.map((s) => (
        <div key={s.label}>
          <dt>{s.label}</dt>
          <dd>{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Barras horizontais de uma cor só, com o valor escrito. */
export function Bars({ items }: { items: { label: string; value: number; text: string }[] }) {
  const max = Math.max(1, ...items.map((i) => i.value));
  return (
    <ul className={styles.bars}>
      {items.map((i) => (
        <li key={i.label}>
          <span>{i.label}</span>
          <b>{i.text}</b>
          <i aria-hidden="true" style={{ transform: `scaleX(${i.value / max})` }} />
        </li>
      ))}
    </ul>
  );
}

/** Linha com descrição, valor e ação. No celular, o valor desce para baixo da descrição. */
export const moneyRow = (isNew?: boolean) => clsx(styles.row, styles.money, isNew && styles.new);
