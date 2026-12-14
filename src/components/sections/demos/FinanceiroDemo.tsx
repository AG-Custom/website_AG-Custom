"use client";

import { useState } from "react";
import { financeiro, type Conta } from "@/content/demos";
import { Bars, moneyRow, Segments } from "./parts";
import { brl, useKeepFocus } from "./util";
import styles from "./demos.module.scss";

const TODAS = "Todas";
type Tela = "conciliacao" | "contas" | "notas";

/**
 * Financeiro de uma fazenda com duas unidades. Pagar uma conta gera o lançamento,
 * o lançamento é conciliado com o banco e só então entra no saldo conferido.
 */
export function FinanceiroDemo() {
  const [unidade, setUnidade] = useState(TODAS);
  const [tela, setTela] = useState<Tela>("conciliacao");
  const [items, setItems] = useState(financeiro.lancamentos);
  const [contas, setContas] = useState(financeiro.contas);
  const [notas, setNotas] = useState(financeiro.notas);
  const [novo, setNovo] = useState<number | null>(null);
  const [cardRef, keepFocus] = useKeepFocus<HTMLDivElement>();

  const daUnidade = (x: { unidade: string }) => unidade === TODAS || x.unidade === unidade;
  const visiveis = items.filter(daUnidade);
  const contasVisiveis = contas.filter(daUnidade);
  const notasVisiveis = notas.filter(daUnidade);
  const pendentes = visiveis.filter((i) => !i.conferido);
  const semNota = notasVisiveis.filter((n) => !n.numero);

  const inicial = financeiro.unidades
    .filter((u) => daUnidade({ unidade: u }))
    .reduce((sum, u) => sum + financeiro.saldoInicial[u], 0);
  const soma = (list: { valor: number }[]) => list.reduce((sum, i) => sum + i.valor, 0);
  const saldo = inicial + soma(visiveis.filter((i) => i.conferido));
  const previsto = saldo + soma(pendentes) + soma(contasVisiveis);

  const gastos = financeiro.categorias
    .map((label) => {
      const value = -soma(visiveis.filter((i) => i.categoria === label && i.valor < 0));
      return { label, value, text: brl(value) };
    })
    .filter((g) => g.value > 0)
    .sort((a, b) => b.value - a.value);

  const marcar = (ids: number[], conferido: boolean) => {
    setItems((list) => list.map((i) => (ids.includes(i.id) ? { ...i, conferido } : i)));
    keepFocus();
  };

  const lancar = (dados: Omit<Conta, "id" | "vence">) => {
    const id = Math.max(...items.map((i) => i.id)) + 1;
    const { nome, categoria, valor } = dados;
    setItems((list) => [{ id, nome, categoria, valor, unidade: dados.unidade, conferido: false }, ...list]);
    setNovo(id);
  };

  const quitar = (conta: Conta) => {
    setContas((list) => list.filter((c) => c.id !== conta.id));
    lancar(conta);
    keepFocus();
  };

  const emitir = (id: number) => {
    const numero = Math.max(...notas.map((n) => n.numero ?? 0)) + 1;
    setNotas((list) => list.map((n) => (n.id === id ? { ...n, numero } : n)));
    keepFocus();
  };

  const adicionar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const valor = Number(data.get("valor"));
    const categoria = String(data.get("categoria"));
    if (!valor || valor < 0) return;
    lancar({
      nome: String(data.get("nome")).trim() || categoria,
      categoria,
      valor: -valor,
      unidade: unidade === TODAS ? financeiro.unidades[0] : unidade,
    });
    form.reset();
    setTela("conciliacao");
    keepFocus();
  };

  return (
    <>
      <div className={styles.card}>
        <div className={styles.head}>
          <h2>Fazenda</h2>
        </div>
        <Segments
          label="Unidade"
          options={[TODAS, ...financeiro.unidades].map((u) => ({ value: u, label: u }))}
          value={unidade}
          onChange={setUnidade}
        />
        <div role="status">
          <p className={styles.label}>Saldo conferido</p>
          <p className={styles.big}>{brl(saldo)}</p>
          <small>Previsto com as contas e os pendentes: {brl(previsto)}</small>
        </div>
        <p className={styles.label}>Para onde vai o dinheiro</p>
        <Bars items={gastos} />
      </div>

      <div className={styles.card} ref={cardRef}>
        <Segments
          label="Tela do financeiro"
          options={[
            { value: "conciliacao", label: "Conciliação", count: pendentes.length },
            { value: "contas", label: "Contas", count: contasVisiveis.length },
            { value: "notas", label: "Notas", count: semNota.length },
          ]}
          value={tela}
          onChange={setTela}
        />

        {tela === "conciliacao" && (
          <>
            <ul className={styles.list}>
              {visiveis.slice(0, 6).map((item) => (
                <li key={item.id} className={moneyRow(item.id === novo)}>
                  <span>
                    {item.nome}
                    <small>
                      {item.unidade}, {item.categoria.toLowerCase()}
                    </small>
                  </span>
                  <b>{brl(item.valor)}</b>
                  {item.conferido ? (
                    <button
                      type="button"
                      className={styles.undo}
                      onClick={() => marcar([item.id], false)}
                      aria-label={`Conferido: ${item.nome}. Desfazer`}
                    >
                      Conferido
                    </button>
                  ) : (
                    <button
                      type="button"
                      className={styles.act}
                      onClick={() => marcar([item.id], true)}
                      aria-label={`Conciliar ${item.nome}`}
                    >
                      Conciliar
                    </button>
                  )}
                </li>
              ))}
            </ul>
            <button
              type="button"
              className={styles.main}
              disabled={pendentes.length === 0}
              onClick={() => marcar(pendentes.map((i) => i.id), true)}
            >
              {pendentes.length ? "Conciliar todos com o banco" : "Tudo conferido com o banco"}
            </button>
          </>
        )}

        {tela === "contas" && (
          <>
            <ul className={styles.list}>
              {contasVisiveis.map((c) => (
                <li key={c.id} className={moneyRow()}>
                  <span>
                    {c.nome}
                    <small>
                      {c.vence}, {c.unidade}
                    </small>
                  </span>
                  <b>{brl(c.valor)}</b>
                  <button
                    type="button"
                    className={styles.act}
                    onClick={() => quitar(c)}
                    aria-label={`${c.valor < 0 ? "Pagar" : "Receber"} ${c.nome}`}
                  >
                    {c.valor < 0 ? "Pagar" : "Receber"}
                  </button>
                </li>
              ))}
              {contasVisiveis.length === 0 && (
                <li className={styles.empty}>Nenhuma conta em aberto. Os lançamentos estão na conciliação.</li>
              )}
            </ul>
            <form className={styles.form} onSubmit={adicionar}>
              <p className={styles.label}>Lançar uma despesa</p>
              <input name="nome" aria-label="Descrição" placeholder="Descrição" maxLength={30} autoComplete="off" />
              <select name="categoria" aria-label="Categoria">
                {financeiro.categorias.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <input
                name="valor"
                type="number"
                inputMode="decimal"
                min="1"
                max="99999"
                step="0.01"
                required
                aria-label="Valor em reais"
                placeholder="Valor"
              />
              <button type="submit" className={styles.main}>
                Lançar
              </button>
            </form>
          </>
        )}

        {tela === "notas" && (
          <ul className={styles.list}>
            {notasVisiveis.map((n) => (
              <li key={n.id} className={moneyRow()}>
                <span>
                  {n.nome}
                  <small>{n.cliente}</small>
                </span>
                <b>{brl(n.valor)}</b>
                {n.numero ? (
                  <span className={styles.done}>Nota {n.numero}</span>
                ) : (
                  <button
                    type="button"
                    className={styles.act}
                    onClick={() => emitir(n.id)}
                    aria-label={`Emitir nota de ${n.nome}`}
                  >
                    Emitir nota
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
