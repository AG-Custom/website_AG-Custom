import type { Viewport } from "next";
import { SiteTheme } from "@/components/layout/SiteTheme";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GlassCursor } from "@/components/ui/GlassCursor";
import { GlassScrollbar } from "@/components/ui/GlassScrollbar";

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

/** Layout do site institucional: tema claro, header com navegação completa e footer. */
export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <SiteTheme>
      <Header />
      <main id="conteudo">{children}</main>
      <Footer />
      <GlassScrollbar />
      <GlassCursor />
    </SiteTheme>
  );
}
