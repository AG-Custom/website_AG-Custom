"use client";

import { useEffect, useRef } from "react";
import styles from "./GlassScrollbar.module.scss";

const MIN_THUMB = 64;

/**
 * Barra de rolagem de vidro, no mesmo material do GlassCursor. Só com mouse: no toque fica a do sistema.
 * Roda, teclado e leitor de tela continuam com a rolagem nativa; esta é só a parte visual e o arraste.
 * A barra do sistema é escondida em styles/globals.scss.
 */
export function GlassScrollbar() {
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const thumb = thumbRef.current;
    if (!track || !thumb) return;
    const html = document.documentElement;
    let raf = 0;
    let grab = 0; // distância do topo da barra até onde ela foi agarrada
    let size = MIN_THUMB;

    const room = () => track.clientHeight - size;
    const max = () => html.scrollHeight - window.innerHeight;

    const draw = () => {
      raf = 0;
      const total = html.scrollHeight;
      const view = window.innerHeight;
      track.hidden = total <= view + 1;
      if (track.hidden) return;
      size = Math.max(MIN_THUMB, (track.clientHeight * view) / total);
      thumb.style.height = `${size}px`;
      thumb.style.transform = `translate3d(0, ${(room() * window.scrollY) / max()}px, 0)`;
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const scrollTo = (clientY: number) => {
      const y = clientY - track.getBoundingClientRect().top - grab;
      window.scrollTo({ top: (y / room()) * max(), behavior: "instant" });
    };
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      e.preventDefault(); // não começa seleção de texto
      // fora da barra, ela vem para o centro do clique
      grab = e.target === thumb ? e.clientY - thumb.getBoundingClientRect().top : size / 2;
      track.setPointerCapture(e.pointerId);
      track.dataset.grabbing = "";
      scrollTo(e.clientY);
    };
    const onMove = (e: PointerEvent) => {
      if (track.hasPointerCapture(e.pointerId)) scrollTo(e.clientY);
    };
    const onEnd = () => {
      delete track.dataset.grabbing;
    };

    draw();
    const observer = new ResizeObserver(queue);
    observer.observe(document.body);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    track.addEventListener("pointerdown", onDown);
    track.addEventListener("pointermove", onMove);
    track.addEventListener("lostpointercapture", onEnd);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      track.removeEventListener("pointerdown", onDown);
      track.removeEventListener("pointermove", onMove);
      track.removeEventListener("lostpointercapture", onEnd);
    };
  }, []);

  return (
    <div ref={trackRef} className={styles.track} aria-hidden="true">
      <div ref={thumbRef} className={styles.thumb} />
    </div>
  );
}
