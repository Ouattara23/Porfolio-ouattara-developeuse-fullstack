import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt =
  "Ouattara Yah — Développeuse Web & Intégratrice Dolibarr ERP/CRM";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const DEEP_BLUE = "#0757A6";
const YELLOW = "#FFD43B";
const MUTED = "#64748B";

/** Image de partage (Open Graph) générée au build : aucun fichier binaire à maintenir. */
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
          padding: 80,
          background: "#FFFFFF",
          color: "#111827",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 40,
            fontWeight: 700,
            color: DEEP_BLUE,
          }}
        >
          {profile.brand.replace(/\.$/, "")}
          <span style={{ color: YELLOW }}>.</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 108,
              fontWeight: 700,
              lineHeight: 1.05,
              color: "#111827",
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 40,
              color: MUTED,
            }}
          >
            {profile.title}
          </div>
          <div
            style={{
              display: "flex",
              width: 140,
              height: 6,
              marginTop: 40,
              background: YELLOW,
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: DEEP_BLUE,
          }}
        >
          Portfolio
        </div>
      </div>
    ),
    { ...size },
  );
}
