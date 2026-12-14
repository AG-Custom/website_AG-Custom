"use client";

import Image from "next/image";
import clsx from "clsx";
import { useState } from "react";
import { pedidos, type Pedido } from "@/content/demos";
import { asOptions, Segments, Stats } from "./parts";
import { brl, useKeepFocus } from "./util";
import styles from "./demos.module.scss";

const { categorias, produtos, molhos, pagamentos, taxaEntrega, fidelidade, fases, acoes, avisos, fila } = pedidos;
const CONCLUIDO = 3;
const modo = (entrega: boolean) => (entrega ? "entrega" : "retirada");
const porMeio = { Pix: "no Pix", Cartão: "no cartão", Dinheiro: "em dinheiro" } as Record<string, string>;

type Etapa = "cardapio" | "sacola" | "acompanhar";
type TelaLoja = "pedidos" | "cardapio";

/**
 * Pedido em duas pontas. O cliente monta, escolhe entrega e pagamento e acompanha;
 * a loja recebe, atualiza o status e controla o que está disponível no cardápio.
 */
export function PedidosDemo() {
  const [qty, setQty] = useState<Record<string, number>>(
    Object.fromEntries(produtos.map((p) => [p.id, p.inicial])),
  );
  const [esgotados, setEsgotados] = useState<string[]>([]);
  const [orders, setOrders] = useState(fila);
  const [clienteRef, focoCliente] = useKeepFocus<HTMLDivElement>();
  const [lojaRef, focoLoja] = useKeepFocus<HTMLDivElement>();

  // ---------- cliente ----------
  const [etapa, setEtapa] = useState<Etapa>("cardapio");
  const [categoria, setCategoria] = useState(categorias[0]);
  const [molho, setMolho] = useState(molhos[0].nome);
  const [entrega, setEntrega] = useState(true);
  const [pagamento, setPagamento] = useState(pagamentos[0]);
  const [pontos, setPontos] = useState(fidelidade.pontos);
  const [usarPontos, setUsarPontos] = useState(false);
  const [mineId, setMineId] = useState<number | null>(null);

  const noCarrinho = produtos.filter((p) => qty[p.id] > 0 && !esgotados.includes(p.id));
  const subtotal = noCarrinho.reduce((sum, p) => sum + qty[p.id] * p.preco, 0);
  const desconto = usarPontos ? Math.min(fidelidade.desconto, subtotal) : 0;
  const total = subtotal + (entrega ? taxaEntrega : 0) - desconto;
  const meu = orders.find((o) => o.id === mineId);

  const irPara = (proxima: Etapa) => {
    setEtapa(proxima);
    focoCliente();
  };

  const change = (id: string, by: number) =>
    setQty((q) => ({ ...q, [id]: Math.min(9, Math.max(0, q[id] + by)) }));

  const pedir = () => {
    const id = Math.max(...orders.map((o) => o.id)) + 1;
    const itens = [...noCarrinho.map((p) => `${qty[p.id]} ${p.nome}`), `Molho ${molho.toLowerCase()}`];
    setOrders([{ id, cliente: "Você", itens, total, entrega, pagamento, fase: 0 }, ...orders]);
    setPontos((p) => p - (usarPontos ? fidelidade.custo : 0));
    setMineId(id);
    setFiltro("abertos");
    setTela("pedidos");
    irPara("acompanhar");
  };

  const novoPedido = () => {
    setMineId(null);
    setUsarPontos(false);
    irPara("cardapio");
  };

  // ---------- loja ----------
  const [tela, setTela] = useState<TelaLoja>("pedidos");
  const [filtro, setFiltro] = useState<"abertos" | "concluidos">("abertos");
  const [aberto, setAberto] = useState<number | null>(null);

  const estaAberto = (o: Pedido) => o.fase < CONCLUIDO && !o.recusado;
  const abertos = orders.filter(estaAberto);
  const concluidos = orders.filter((o) => !estaAberto(o));
  const validos = orders.filter((o) => !o.recusado);
  const vendas = validos.reduce((sum, o) => sum + o.total, 0);
  const lista = (filtro === "abertos" ? abertos : concluidos).slice(0, 5);

  const avancar = (o: Pedido) => {
    const fase = o.fase + 1;
    setOrders((list) => list.map((x) => (x.id === o.id ? { ...x, fase } : x)));
    if (o.id === mineId && fase === CONCLUIDO) setPontos((p) => p + Math.floor(o.total));
    focoLoja();
  };

  const recusar = (id: number) => {
    setOrders((list) => list.map((x) => (x.id === id ? { ...x, recusado: true } : x)));
    if (id === mineId && usarPontos) setPontos((p) => p + fidelidade.custo);
    setAberto(null);
    focoLoja();
  };

  const status = (o: Pedido) => (o.recusado ? "Recusado" : fases[modo(o.entrega)][o.fase]);

  return (
    <>
      <div className={styles.card} ref={clienteRef}>
        <div className={styles.head}>
          <h2>{etapa === "acompanhar" ? `Pedido ${mineId}` : "O cliente pede"}</h2>
          <small>{pontos} pontos</small>
        </div>

        {etapa === "cardapio" && (
          <>
            <Segments label="Categoria" options={asOptions(categorias)} value={categoria} onChange={setCategoria} />
            <ul className={styles.list}>
              {produtos
                .filter((p) => p.categoria === categoria)
                .map((p) => {
                  const semEstoque = esgotados.includes(p.id);
                  return (
                    <li key={p.id} className={clsx(styles.row, semEstoque && styles.off)}>
                      <Image src={p.foto} alt="" width={64} height={52} />
                      <span>
                        {p.nome}
                        <small>{brl(p.preco)}</small>
                      </span>
                      {semEstoque ? (
                        <small className={styles.tagline}>Esgotado</small>
                      ) : (
                        <div className={styles.qty}>
                          <button type="button" onClick={() => change(p.id, -1)} aria-label={`Menos ${p.nome}`}>
                            −
                          </button>
                          <b aria-live="polite">{qty[p.id]}</b>
                          <button type="button" onClick={() => change(p.id, 1)} aria-label={`Mais ${p.nome}`}>
                            +
                          </button>
                        </div>
                      )}
                    </li>
                  );
                })}
            </ul>
            <p className={styles.label} id="demo-molho">
              Escolha o molho
            </p>
            <div className={styles.sauces} role="group" aria-labelledby="demo-molho">
              {molhos.map((m) => (
                <button key={m.nome} type="button" aria-pressed={m.nome === molho} onClick={() => setMolho(m.nome)}>
                  <Image src={m.foto} alt="" width={44} height={44} />
                  {m.nome}
                </button>
              ))}
            </div>
            <button
              type="button"
              className={styles.main}
              disabled={subtotal === 0}
              onClick={() => irPara("sacola")}
            >
              Ver sacola, {brl(subtotal)}
            </button>
          </>
        )}

        {etapa === "sacola" && (
          <>
            <Segments
              label="Como receber"
              options={[
                { value: "entrega", label: "Entrega" },
                { value: "retirada", label: "Retirar na loja" },
              ]}
              value={modo(entrega)}
              onChange={(v) => setEntrega(v === "entrega")}
            />
            <Segments label="Pagamento" options={asOptions(pagamentos)} value={pagamento} onChange={setPagamento} />
            <dl className={styles.bill}>
              {noCarrinho.map((p) => (
                <div key={p.id}>
                  <dt>
                    {qty[p.id]} {p.nome}
                  </dt>
                  <dd>{brl(qty[p.id] * p.preco)}</dd>
                </div>
              ))}
              <div>
                <dt>Molho {molho.toLowerCase()}</dt>
                <dd>Grátis</dd>
              </div>
              {entrega && (
                <div>
                  <dt>Entrega</dt>
                  <dd>{brl(taxaEntrega)}</dd>
                </div>
              )}
              {usarPontos && (
                <div>
                  <dt>Desconto dos pontos</dt>
                  <dd>{brl(-desconto)}</dd>
                </div>
              )}
              <div className={styles.sum}>
                <dt>Total</dt>
                <dd>{brl(total)}</dd>
              </div>
            </dl>
            {pontos >= fidelidade.custo && (
              <label className={styles.check}>
                <input type="checkbox" checked={usarPontos} onChange={(e) => setUsarPontos(e.target.checked)} />
                Trocar {fidelidade.custo} pontos por {brl(fidelidade.desconto)}
              </label>
            )}
            <button type="button" className={styles.main} disabled={subtotal === 0} onClick={pedir}>
              Confirmar pedido
            </button>
            <button type="button" className={styles.link} onClick={() => irPara("cardapio")}>
              Voltar ao cardápio
            </button>
          </>
        )}

        {etapa === "acompanhar" && meu && (
          <>
            <div role="status">
              <small>
                {brl(meu.total)} {porMeio[meu.pagamento]}
              </small>
              <div className={styles.steps} aria-hidden="true">
                {fases.entrega.slice(1).map((fase, i) => (
                  <i key={fase} className={clsx(!meu.recusado && meu.fase > i && styles.on)} />
                ))}
              </div>
              <p className={styles.phase}>
                {meu.recusado ? "Pedido recusado" : meu.fase ? status(meu) : "Aguardando a loja"}
              </p>
              <p className={styles.label}>Avisos no WhatsApp do cliente</p>
              <ul className={styles.chat}>
                {avisos[modo(meu.entrega)].slice(0, meu.fase + 1).map((texto) => (
                  <li key={texto}>{texto}</li>
                ))}
                {meu.recusado && <li>A loja não conseguiu aceitar o pedido desta vez.</li>}
                {meu.fase === CONCLUIDO && <li>Você ganhou {Math.floor(meu.total)} pontos.</li>}
              </ul>
            </div>
            <button type="button" className={styles.main} onClick={novoPedido}>
              Fazer outro pedido
            </button>
          </>
        )}
      </div>

      <div className={styles.card} ref={lojaRef}>
        <div className={styles.head}>
          <h2>A loja recebe</h2>
          <Segments
            label="Tela da loja"
            options={[
              { value: "pedidos", label: "Pedidos" },
              { value: "cardapio", label: "Cardápio" },
            ]}
            value={tela}
            onChange={setTela}
          />
        </div>
        <Stats
          items={[
            { label: "Vendas de hoje", value: brl(vendas) },
            { label: "Pedidos", value: String(validos.length) },
            { label: "Valor médio", value: brl(validos.length ? vendas / validos.length : 0) },
          ]}
        />

        {tela === "pedidos" && (
          <>
            <Segments
              label="Filtrar pedidos"
              options={[
                { value: "abertos", label: "Em aberto", count: abertos.length },
                { value: "concluidos", label: "Concluídos", count: concluidos.length },
              ]}
              value={filtro}
              onChange={setFiltro}
            />
            <ul className={styles.list}>
              {lista.map((o) => (
                <li key={o.id} className={clsx(styles.item, o.id === mineId && styles.new)}>
                  <div className={clsx(styles.row, styles.money)}>
                    <button
                      type="button"
                      className={styles.open}
                      aria-expanded={aberto === o.id}
                      onClick={() => setAberto(aberto === o.id ? null : o.id)}
                    >
                      {o.id}, {o.cliente}
                      <small>{status(o)}</small>
                    </button>
                    <b>{brl(o.total)}</b>
                    {estaAberto(o) && (
                      <button
                        type="button"
                        className={styles.act}
                        onClick={() => avancar(o)}
                        aria-label={`${acoes[modo(o.entrega)][o.fase]} pedido ${o.id}`}
                      >
                        {acoes[modo(o.entrega)][o.fase]}
                      </button>
                    )}
                  </div>
                  {aberto === o.id && (
                    <div className={styles.detail}>
                      <p>{o.itens.join(", ")}</p>
                      <p>
                        {o.entrega ? "Entrega" : "Retirada na loja"}, pagamento {porMeio[o.pagamento]}
                      </p>
                      {o.fase === 0 && !o.recusado && (
                        <button type="button" className={styles.link} onClick={() => recusar(o.id)}>
                          Recusar pedido
                        </button>
                      )}
                    </div>
                  )}
                </li>
              ))}
              {lista.length === 0 && (
                <li className={styles.empty}>Nenhum pedido em aberto. Faça um pelo lado do cliente.</li>
              )}
            </ul>
          </>
        )}

        {tela === "cardapio" && (
          <ul className={clsx(styles.list, styles.two)}>
            {produtos.map((p) => {
              const disponivel = !esgotados.includes(p.id);
              return (
                <li key={p.id} className={styles.row}>
                  <span id={`demo-prod-${p.id}`}>
                    {p.nome}
                    <small>{disponivel ? "Disponível" : "Esgotado"}</small>
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={disponivel}
                    aria-labelledby={`demo-prod-${p.id}`}
                    className={styles.switch}
                    onClick={() =>
                      setEsgotados((list) => (disponivel ? [...list, p.id] : list.filter((id) => id !== p.id)))
                    }
                  />
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
}
