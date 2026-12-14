import { Host_Grotesk } from "next/font/google";
import clsx from "clsx";
import styles from "./SiteTheme.module.scss";

// Fonte do site institucional (OFL). A landing de oferta continua em Geist (ver app/layout.tsx).
const hostGrotesk = Host_Grotesk({ subsets: ["latin"], variable: "--font-host", display: "swap" });

/** Tema claro do site institucional: aplica os tokens de [data-theme="light"] e a fonte. */
export function SiteTheme({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div data-theme="light" className={clsx(hostGrotesk.variable, styles.theme)}>
      {children}
    </div>
  );
}
