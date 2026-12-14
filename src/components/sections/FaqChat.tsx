"use client";

import clsx from "clsx";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { faq } from "@/content/home";
import { site } from "@/content/site";
import { whatsappHref } from "@/lib/whatsapp";
import styles from "./FaqChat.module.scss";

const TYPING_MS = 750;

/** Perguntas frequentes em forma de conversa: a pessoa escolhe a pergunta e a resposta chega. */
export function FaqChat() {
  const [asked, setAsked] = useState<number[]>([0]);
  const [typing, setTyping] = useState(false);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!typing) return;
    const timer = setTimeout(() => setTyping(false), TYPING_MS);
    return () => clearTimeout(timer);
  }, [typing]);

  // rola só a conversa, nunca a página
  useEffect(() => {
    const el = log.current;
    if (el && asked.length > 1) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [asked, typing]);

  const ask = (i: number) => {
    if (asked[asked.length - 1] === i) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setAsked((list) => [...list.filter((n) => n !== i), i]); // repetir traz a resposta para o fim
    setTyping(!calm);
  };

  return (
    <section className={styles.section} aria-labelledby="faq-title">
      <div className={styles.stage}>
        <div className={styles.side}>
          <h2 id="faq-title">Pode perguntar.</h2>
          <div className={styles.questions}>
            {faq.map((item, i) => (
              <button
                key={item.question}
                type="button"
                className={clsx(asked.includes(i) && styles.asked)}
                onClick={() => ask(i)}
              >
                {item.question}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.window}>
          <div className={styles.bar}>
            <span>
              <Image src="/logo-ag-escuro.svg" alt="" width={34} height={17} unoptimized />
            </span>
            <p>
              <strong>{site.name}</strong>
              <small>Perguntas frequentes</small>
            </p>
          </div>

          <div ref={log} className={styles.log} role="log" aria-label="Conversa" tabIndex={0}>
            {asked.map((i, n) => {
              const last = n === asked.length - 1;
              return (
                <div key={i} className={styles.turn}>
                  <p className={styles.me}>{faq[i].question}</p>
                  {last && typing ? (
                    <p className={clsx(styles.ag, styles.typing)} aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </p>
                  ) : (
                    <p className={styles.ag}>{faq[i].answer}</p>
                  )}
                </div>
              );
            })}
          </div>

          <div className={styles.foot}>
            <p>Sua pergunta não está aqui?</p>
            <Button href={whatsappHref("Olá, AG Custom! Tenho uma dúvida.")} external>
              Perguntar no WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
