"use client";

import clsx from "clsx";
import { useState } from "react";
import { agenda, type Consulta } from "@/content/demos";
import { asOptions, Bars, moneyRow, Segments } from "./parts";
import { brl, useKeepFocus } from "./util";
import styles from "./demos.module.scss";

const { profissionais, dias, horarios, fases, acoes, tipos } = agenda;
const EM_ATENDIMENTO = 2;
const ATENDIDA = 3;
const valorDe = (c: Consulta) => tipos.find((t) => t.nome === c.tipo)?.valor ?? 0;

type Tela = "dia" | "prontuario" | "financeiro";

/**
 * Clínica com dois profissionais. A consulta marcada passa pelo dia, abre o prontuário
 * durante o atendimento e, ao terminar, vira um valor a receber no financeiro.
 */
export function AgendaDemo() {
  const [consultas, setConsultas] = useState(agenda.consultas);
  const [pacientes, setPacientes] = useState(agenda.pacientes);
  const [profissional, setProfissional] = useState(profissionais[0]);
  const [dia, setDia] = useState(dias[0]);
  const [tela, setTela] = useState<Tela>("dia");
  const [ficha, setFicha] = useState(agenda.pacientes[0].nome);
  const [nota, setNota] = useState("");
  const [novo, setNovo] = useState<number | null>(null);
  const [painelRef, keepFocus] = useKeepFocus<HTMLDivElement>();

  // formulário de marcação
  const [hora, setHora] = useState<string | null>(null);
  const [paciente, setPaciente] = useState(agenda.pacientes[2].nome);
  const [tipo, setTipo] = useState(tipos[0].nome);

  const doDia = consultas
    .filter((c) => c.dia === dia && c.profissional === profissional)
    .sort((a, b) => a.hora.localeCompare(b.hora));
  const ocupados = doDia.map((c) => c.hora);
  const atendidas = consultas.filter((c) => c.fase === ATENDIDA);
  const aReceber = atendidas.filter((c) => !c.pago);
  const soma = (list: Consulta[]) => list.reduce((sum, c) => sum + valorDe(c), 0);

  const escolher = (fn: () => void) => {
    fn();
    setHora(null);
  };

  const marcar = () => {
    if (!hora) return;
    const id = Math.max(...consultas.map((c) => c.id)) + 1;
    setConsultas((list) => [...list, { id, dia, profissional, hora, paciente, tipo, fase: 0, pago: false }]);
    setNovo(id);
    setHora(null);
    setTela("dia");
    keepFocus();
  };

  const atualizar = (id: number, dados: Partial<Consulta>) => {
    setConsultas((list) => list.map((c) => (c.id === id ? { ...c, ...dados } : c)));
    keepFocus();
  };

  const avancar = (c: Consulta) => {
    const fase = c.fase + 1;
    atualizar(c.id, { fase });
    if (fase === EM_ATENDIMENTO) {
      setFicha(c.paciente);
      setTela("prontuario");
    }
    if (fase === ATENDIDA) setTela("financeiro");
  };

  const cancelar = (id: number) => {
    setConsultas((list) => list.filter((c) => c.id !== id));
    keepFocus();
  };

  const anotar = (e: React.FormEvent) => {
    e.preventDefault();
    const texto = nota.trim();
    if (!texto) return;
    setPacientes((list) =>
      list.map((p) =>
        p.nome === ficha ? { ...p, historico: [...p.historico, { quando: "Agora", texto }] } : p,
      ),
    );
    setNota("");
  };

  const abrirFicha = (nome: string) => {
    setFicha(nome);
    setTela("prontuario");
    keepFocus();
  };

  const atual = pacientes.find((p) => p.nome === ficha) ?? pacientes[0];
  const emAtendimento = consultas.find((c) => c.paciente === ficha && c.fase === EM_ATENDIMENTO);

  return (
    <>
      <div className={styles.card}>
        <div className={styles.head}>
          <h2>Marcar consulta</h2>
        </div>
        <Segments
          label="Profissional"
          options={asOptions(profissionais)}
          value={profissional}
          onChange={(v) => escolher(() => setProfissional(v))}
        />
        <Segments label="Dia" options={asOptions(dias)} value={dia} onChange={(v) => escolher(() => setDia(v))} />
        <div className={styles.slots} role="group" aria-label="Horários">
          {horarios.map((h) => {
            const ocupado = ocupados.includes(h);
            return (
              <button
                key={h}
                type="button"
                disabled={ocupado}
                aria-pressed={h === hora}
                aria-label={ocupado ? `${h}, ocupado` : h}
                onClick={() => setHora(h)}
              >
                {h}
              </button>
            );
          })}
        </div>
        <div className={styles.fields}>
          <label>
            Paciente
            <select value={paciente} onChange={(e) => setPaciente(e.target.value)}>
              {pacientes.map((p) => (
                <option key={p.nome}>{p.nome}</option>
              ))}
            </select>
          </label>
          <label>
            Tipo
            <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
              {tipos.map((t) => (
                <option key={t.nome}>{t.nome}</option>
              ))}
            </select>
          </label>
        </div>
        <button type="button" className={styles.main} disabled={!hora} onClick={marcar}>
          {hora ? `Marcar ${dia.toLowerCase()} às ${hora}` : "Escolha um horário"}
        </button>
      </div>

      <div className={styles.card} ref={painelRef}>
        <Segments
          label="Tela da clínica"
          options={[
            { value: "dia", label: "Dia", count: doDia.length },
            { value: "prontuario", label: "Prontuário" },
            { value: "financeiro", label: "Financeiro", count: aReceber.length },
          ]}
          value={tela}
          onChange={setTela}
        />

        {tela === "dia" && (
          <ul className={styles.list}>
            {doDia.map((c) => (
              <li key={c.id} className={clsx(styles.row, c.id === novo && styles.new)}>
                <b>{c.hora}</b>
                <button type="button" className={styles.open} onClick={() => abrirFicha(c.paciente)}>
                  {c.paciente}
                  <small>
                    {c.tipo}, {fases[c.fase].toLowerCase()}
                  </small>
                </button>
                {c.fase < EM_ATENDIMENTO && (
                  <button
                    type="button"
                    className={styles.cancel}
                    onClick={() => cancelar(c.id)}
                    aria-label={`Cancelar consulta de ${c.paciente} às ${c.hora}`}
                    title="Cancelar consulta"
                  >
                    ×
                  </button>
                )}
                {c.fase < ATENDIDA && (
                  <button
                    type="button"
                    className={styles.act}
                    onClick={() => avancar(c)}
                    aria-label={`${acoes[c.fase]} consulta de ${c.paciente}`}
                  >
                    {acoes[c.fase]}
                  </button>
                )}
              </li>
            ))}
            {doDia.length === 0 && (
              <li className={styles.empty}>
                {profissional} não tem consultas neste dia. Escolha um horário e marque a primeira.
              </li>
            )}
          </ul>
        )}

        {tela === "prontuario" && (
          <>
            <div className={styles.fields}>
              <label>
                Paciente
                <select value={ficha} onChange={(e) => setFicha(e.target.value)}>
                  {pacientes.map((p) => (
                    <option key={p.nome}>{p.nome}</option>
                  ))}
                </select>
              </label>
              <div>
                Atendimento
                <p>{atual.convenio}</p>
              </div>
            </div>
            <ol className={styles.history}>
              {atual.historico.slice(-4).map((h, i) => (
                <li key={`${h.quando}-${i}-${h.texto}`}>
                  <small>{h.quando}</small>
                  {h.texto}
                </li>
              ))}
              {atual.historico.length === 0 && <li>Primeira vez na clínica. O histórico começa aqui.</li>}
            </ol>
            <form className={styles.form} onSubmit={anotar}>
              <input
                value={nota}
                onChange={(e) => setNota(e.target.value)}
                aria-label={`Anotação no prontuário de ${ficha}`}
                placeholder="Escreva uma anotação"
                maxLength={90}
                autoComplete="off"
              />
              <button type="submit" className={styles.act} disabled={!nota.trim()}>
                Salvar
              </button>
            </form>
            {emAtendimento && (
              <button type="button" className={styles.main} onClick={() => avancar(emAtendimento)}>
                Concluir atendimento
              </button>
            )}
          </>
        )}

        {tela === "financeiro" && (
          <>
            <div role="status">
              <p className={styles.label}>Recebido na semana</p>
              <p className={styles.big}>{brl(soma(atendidas.filter((c) => c.pago)))}</p>
              <small>Previsto com todas as consultas marcadas: {brl(soma(consultas))}</small>
            </div>
            <Bars
              items={profissionais.map((p) => {
                const value = soma(consultas.filter((c) => c.profissional === p));
                return { label: p, value, text: brl(value) };
              })}
            />
            <ul className={styles.list}>
              {aReceber.slice(0, 4).map((c) => (
                <li key={c.id} className={moneyRow()}>
                  <span>
                    {c.paciente}
                    <small>
                      {c.tipo}, {c.dia.toLowerCase()} às {c.hora}
                    </small>
                  </span>
                  <b>{brl(valorDe(c))}</b>
                  <button
                    type="button"
                    className={styles.act}
                    onClick={() => atualizar(c.id, { pago: true })}
                    aria-label={`Receber de ${c.paciente}`}
                  >
                    Receber
                  </button>
                </li>
              ))}
              {aReceber.length === 0 && <li className={styles.empty}>Todas as consultas atendidas foram pagas.</li>}
            </ul>
          </>
        )}
      </div>
    </>
  );
}
