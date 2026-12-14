"use client";

import { useEffect, useRef } from "react";
import styles from "./CtaBand.module.scss";

/**
 * Animação da logo (Remotion, projeto agcustom-videos). Toca uma vez sempre que entra na tela.
 * Com "reduzir movimento", ou se o navegador bloquear o autoplay, mostra o quadro final.
 */
export function LogoVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const showEnd = () => {
      const seek = () => {
        video.currentTime = Math.max(0, video.duration - 0.1);
      };
      if (video.readyState >= 1) seek();
      else {
        video.addEventListener("loadedmetadata", seek, { once: true });
        video.load();
      }
    };

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        if (calm) {
          showEnd();
          observer.disconnect();
          return;
        }
        video.currentTime = 0;
        video.play().catch(showEnd);
      },
      { threshold: 0.4 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={styles.video}
      src="/logo-ag.mp4"
      width={1920}
      height={1080}
      muted
      playsInline
      preload="none"
      aria-label="Animação da logo AG Custom"
    />
  );
}
