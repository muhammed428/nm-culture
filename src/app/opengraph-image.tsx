import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/* The customer's logo with its flat background cleared — mark identical,
   embedded directly so the OG card shows it cleanly on white. */
const logoSrc = `data:image/png;base64,${readFileSync(
  join(process.cwd(), "public", "brand", "nm-logo-clear.png"),
).toString("base64")}`;

export const alt = "NM Culture — Outfitters like never before";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#ffffff",
        color: "#000000",
        padding: "64px 72px",
        position: "relative",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: -80,
          top: -80,
          width: 420,
          height: 420,
          borderRadius: 9999,
          background: "#ff3b2f",
          opacity: 0.9,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 60,
          top: 40,
          width: 260,
          height: 260,
          borderRadius: 9999,
          border: "2px solid rgba(233,211,154,0.45)",
        }}
      />
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        {/* biome-ignore lint/performance/noImgElement: satori OG images can't use next/image — a plain <img> with a data URI is the only option */}
        <img
          src={logoSrc}
          alt=""
          width={64}
          height={64}
          style={{ width: 64, height: 64, objectFit: "cover" }}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: 8 }}>NM CULTURE</span>
          <span style={{ fontSize: 15, color: "#e9d39a", letterSpacing: 6, marginTop: 4 }}>
            VIJAYAWADA · INDIA
          </span>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: 104, fontWeight: 900, lineHeight: 0.92, letterSpacing: -2 }}>
          OUTFITTERS
        </span>
        <span style={{ fontSize: 104, fontWeight: 900, lineHeight: 0.92, letterSpacing: -2 }}>
          LIKE NEVER
        </span>
        <span
          style={{
            fontSize: 104,
            fontWeight: 900,
            lineHeight: 0.92,
            letterSpacing: -2,
            color: "#e9d39a",
          }}
        >
          BEFORE.
        </span>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid rgba(255,255,255,0.16)",
          paddingTop: 24,
          fontSize: 20,
          letterSpacing: 3,
          color: "#a9a29a",
        }}
      >
        <span>ANIME × STREETWEAR · DROP 001 LIVE</span>
        <span style={{ color: "#e9d39a" }}>@nm__culture</span>
      </div>
    </div>,
    { ...size },
  );
}
