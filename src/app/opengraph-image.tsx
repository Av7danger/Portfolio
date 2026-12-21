import { ImageResponse } from "next/og";

export const alt = "Anish Varma: Systems & AI Security Researcher";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#030303",
          color: "#f5f5f5",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, color: "#737373", textTransform: "uppercase" }}>
          Systems &amp; AI Security
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 132, fontWeight: 800, lineHeight: 0.9, letterSpacing: -4 }}>ANISH</div>
          <div style={{ fontSize: 132, fontWeight: 800, lineHeight: 0.9, letterSpacing: -4 }}>VARMA</div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#a3a3a3" }}>
            Security researcher: autonomous agents, trust boundaries, AI/ML systems
          </div>
        </div>
        <div style={{ display: "flex", gap: 20, fontSize: 24 }}>
          <div style={{ display: "flex", padding: "10px 18px", border: "1px solid rgba(239,68,68,0.4)", color: "#fca5a5", background: "rgba(239,68,68,0.1)" }}>
            Saltcorn · Critical 9.3
          </div>
          <div style={{ display: "flex", padding: "10px 18px", border: "1px solid rgba(245,158,11,0.4)", color: "#fcd34d", background: "rgba(245,158,11,0.1)" }}>
            Beckn ONIX · High 7.6
          </div>
          <div style={{ display: "flex", marginLeft: "auto", alignItems: "center", color: "#737373" }}>av7danger.dev</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
