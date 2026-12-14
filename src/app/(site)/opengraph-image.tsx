import { ImageResponse } from "next/og";

// Imagem de compartilhamento do site institucional (tema claro).
export const alt = "AG Custom — Sistemas feitos para a rotina do seu negócio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#ffffff",
          color: "#111214",
        }}
      >
        <div style={{ display: "flex", fontSize: 34 }}>AG Custom</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", width: 190, height: 22, background: "#582ec9", marginBottom: 40 }} />
          <div style={{ display: "flex", fontSize: 92, lineHeight: 1.02, letterSpacing: -4 }}>
            Sistemas feitos para a rotina do seu negócio.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#5c5f66" }}>agcustom.com.br</div>
      </div>
    ),
    size,
  );
}
