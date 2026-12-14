"use client";

import { useEffect, useRef } from "react";
import styles from "./GlassCursor.module.scss";

const SIZE = 64; // quadro em px; a seta ocupa ~50
const GRID = 7; // public/cursor/seta.webp: 7×7 inclinações
const CENTER = (GRID - 1) / 2;
/** Quanto a lente desloca, em px: faixa do mapa (0,5) sobre a largura do quadro (1,22). Ver scripts/cursor. */
const LENS_SCALE = (0.5 / 1.22) * SIZE;

const NATIVE = "input:not([type=checkbox]), textarea, select, iframe";
const ACTION = "a, button, label, summary";
const TILT_GAIN = 0.009; // ~0,8 de inclinação a 800 px/s
/** Fração do caminho andada em dt ms: mantém o ritmo igual em telas de 60 ou 165 Hz. */
const ease = (dt: number, tau: number) => 1 - Math.exp(-dt / tau);
const clamp = (v: number, max: number) => Math.max(-max, Math.min(max, v));

/**
 * Cursor de vidro: a seta 3D acompanha o mouse, inclina com o movimento e entorta o que está atrás.
 * A ponta fica sempre na posição exata do mouse. Só com mouse de verdade e sem "reduzir movimento";
 * em campos de texto, volta o cursor do sistema. A distorção usa SVG em backdrop-filter (só Chromium,
 * classe .liquid no <html>); nos outros navegadores fica o vidro transparente, sem entortar.
 */
export function GlassCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const glassRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const glass = glassRef.current;
    if (!root || !glass) return;

    const allowed = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)",
    );
    const html = document.documentElement;
    let stop: (() => void) | undefined;

    const start = () => {
      const pos = { x: 0, y: 0 };
      const tilt = { x: 0, y: 0 };
      const goal = { x: 0, y: 0 };
      let scale = 1;
      let hover = 1;
      let pressed = false;
      let target: Element | null = null;
      let raf = 0;
      let last = 0;
      let ready = false;
      let active = true;

      // só esconde o cursor do sistema quando a imagem já está pronta
      const img = new Image();
      img.src = "/cursor/seta.webp";
      img
        .decode()
        .then(() => {
          ready = active;
        })
        .catch(() => {});

      const place = () => {
        root.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) rotate(${(tilt.x * 5).toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      };

      const hide = () => {
        html.removeAttribute("data-glass-cursor");
        target = null;
      };

      const read = (el: Element) => {
        target = el;
        if (el.closest(NATIVE)) {
          html.setAttribute("data-glass-cursor", "native");
          return;
        }
        html.setAttribute("data-glass-cursor", "on");
        const title = el.closest("h1, h2");
        if (el.closest(ACTION)) hover = 1.12;
        else if (title && parseFloat(getComputedStyle(title).fontSize) >= 40) hover = 1.9;
        else hover = 1;
      };

      const frame = (now: number) => {
        const dt = Math.min(now - last, 50);
        last = now;
        goal.x -= goal.x * ease(dt, 110);
        goal.y -= goal.y * ease(dt, 110);
        tilt.x += (goal.x - tilt.x) * ease(dt, 60);
        tilt.y += (goal.y - tilt.y) * ease(dt, 60);
        const wanted = hover * (pressed ? 0.84 : 1);
        scale += (wanted - scale) * ease(dt, 70);
        const resting =
          Math.abs(tilt.x) + Math.abs(tilt.y) + Math.abs(goal.x) + Math.abs(goal.y) < 0.02 &&
          Math.abs(wanted - scale) < 0.004;
        if (resting) {
          tilt.x = tilt.y = 0;
          scale = wanted;
        }
        const col = Math.round(CENTER + tilt.x * CENTER);
        const row = Math.round(CENTER + tilt.y * CENTER);
        glass.style.backgroundPosition = `${(col / (GRID - 1)) * 100}% ${(row / (GRID - 1)) * 100}%`;
        place();
        raf = resting ? 0 : requestAnimationFrame(frame);
      };
      const wake = () => {
        if (raf) return;
        last = performance.now();
        raf = requestAnimationFrame(frame);
      };

      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return hide();
        if (!ready) return;
        // a primeira posição depois de sumir não conta como movimento
        if (target) {
          goal.x = clamp(goal.x + (e.clientX - pos.x) * TILT_GAIN, 1);
          goal.y = clamp(goal.y + (e.clientY - pos.y) * TILT_GAIN, 1);
        }
        pos.x = e.clientX;
        pos.y = e.clientY;
        if (e.target instanceof Element && e.target !== target) read(e.target);
        place();
        wake();
      };
      // rolar a página troca o que está embaixo do cursor parado
      const onScroll = () => {
        if (!target) return;
        const el = document.elementFromPoint(pos.x, pos.y);
        if (el && el !== target) {
          read(el);
          wake();
        }
      };
      const onDown = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return hide();
        pressed = true;
        wake();
      };
      const onUp = () => {
        pressed = false;
        wake();
      };

      const options = { passive: true } as const;
      window.addEventListener("pointermove", onMove, options);
      window.addEventListener("pointerdown", onDown, options);
      window.addEventListener("pointerup", onUp, options);
      window.addEventListener("pointercancel", onUp, options);
      window.addEventListener("scroll", onScroll, options);
      html.addEventListener("pointerleave", hide);
      window.addEventListener("dragstart", hide); // ao arrastar, quem desenha o cursor é o sistema

      return () => {
        active = false;
        cancelAnimationFrame(raf);
        hide();
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
        window.removeEventListener("scroll", onScroll);
        html.removeEventListener("pointerleave", hide);
        window.removeEventListener("dragstart", hide);
      };
    };

    const sync = () => {
      stop?.();
      stop = allowed.matches ? start() : undefined;
    };
    sync();
    allowed.addEventListener("change", sync);
    return () => {
      allowed.removeEventListener("change", sync);
      stop?.();
    };
  }, []);

  return (
    <div ref={rootRef} className={styles.cursor} aria-hidden="true">
      <svg width="0" height="0">
        <filter id="cursor-lens" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
          <feImage href="/cursor/lente.png" preserveAspectRatio="none" result="map" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="map"
            scale={LENS_SCALE}
            xChannelSelector="R"
            yChannelSelector="G"
          />
          {/* suaviza o serrilhado: o deslocamento não tem antialias */}
          <feGaussianBlur stdDeviation="0.35" />
        </filter>
      </svg>
      <div className={styles.lens} />
      <div ref={glassRef} className={styles.glass} />
    </div>
  );
}
