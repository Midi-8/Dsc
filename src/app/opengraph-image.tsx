import { ImageResponse } from "next/og";

export const alt =
  "DSC Têxteis — Domingos Silva & Cunha, Lda. · Atoalhados feitos em Portugal";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 68px",
          backgroundColor: "#0E2235",
          color: "#FFFFFF",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 24,
            left: 24,
            right: 24,
            bottom: 24,
            border: "1px solid rgba(229, 154, 75, 0.35)",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: 48,
                height: 48,
                border: "1px solid #E59A4B",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
                letterSpacing: "0.08em",
                color: "#FFFFFF",
              }}
            >
              DSC
            </div>
            <span
              style={{
                fontFamily: "sans-serif",
                fontSize: 16,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#E59A4B",
              }}
            >
              Domingos Silva &amp; Cunha, Lda.
            </span>
          </div>

          <span
            style={{
              fontFamily: "sans-serif",
              fontSize: 14,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(255, 255, 255, 0.72)",
            }}
          >
            ISO 9001 · Desde 1993
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "940px",
          }}
        >
          <div
            style={{
              fontSize: 64,
              lineHeight: 1.08,
              color: "#FFFFFF",
              letterSpacing: "-0.02em",
            }}
          >
            Atoalhados &amp; Confeção Têxtil em Portugal.
          </div>
          <div
            style={{
              fontFamily: "sans-serif",
              fontSize: 24,
              lineHeight: 1.4,
              color: "rgba(255, 255, 255, 0.8)",
              fontWeight: 300,
            }}
          >
            Terry textiles &amp; tailored manufacturing · Roriz, Santo Tirso
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255, 255, 255, 0.16)",
            paddingTop: "22px",
            fontFamily: "sans-serif",
            fontSize: 15,
            letterSpacing: "0.12em",
            color: "rgba(255, 255, 255, 0.72)",
          }}
        >
          <span>WWW.DSC-TEXTEIS.COM</span>
          <span style={{ color: "#E59A4B" }}>PT · EN</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
