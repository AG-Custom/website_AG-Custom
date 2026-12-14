import Image from "next/image";
import clsx from "clsx";
import styles from "./MediaFrame.module.scss";

type MediaFrameProps = {
  src: string;
  alt: string;
  device?: "browser" | "phone";
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/** Moldura discreta para telas reais dos projetos: cantos e sombra no desktop, aparelho no celular. */
export function MediaFrame({
  src,
  alt,
  device = "browser",
  sizes = "(min-width: 1024px) 60vw, 100vw",
  priority,
  className,
}: MediaFrameProps) {
  const isPhone = device === "phone";
  const screen = (
    <div className={styles.screen}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={styles.image} />
    </div>
  );
  return (
    <figure className={clsx(isPhone ? styles.phone : styles.browser, className)}>
      {isPhone ? <div className={styles.bezel}>{screen}</div> : screen}
    </figure>
  );
}
