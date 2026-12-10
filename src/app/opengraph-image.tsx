import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";
export const alt = "DSC Têxteis - Domingos Silva & Cunha, Lda.";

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
          padding: "72px 84px",
          background: "linear-gradient(135deg, #0E2235 0%, #091827 65%, #075E94 100%)",
          color: "#FFFFFF",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              fontSize: "24px",
              fontFamily: "sans-serif",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#E59A4B",
            }}
          >
            <span>DSC TÊXTEIS</span>
          </div>
          <div
            style={{
              fontSize: "18px",
              fontFamily: "sans-serif",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.72)",
            }}
          >
            ISO 9001 · PORTUGAL
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              width: "76px",
              height: "3px",
              background: "#C86D14",
            }}
          />
          <div
            style={{
              fontSize: "68px",
              lineHeight: 1.06,
              letterSpacing: "-0.02em",
              maxWidth: "960px",
            }}
          >
            Atoalhados feitos em Portugal.
          </div>
          <div
            style={{
              fontSize: "26px",
              fontFamily: "sans-serif",
              fontWeight: 300,
              color: "rgba(255,255,255,0.82)",
            }}
          >
            Domingos Silva &amp; Cunha, Lda. · Confeção têxtil desde 1993
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "18px",
            fontFamily: "sans-serif",
            color: "rgba(255,255,255,0.65)",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: "24px",
          }}
        >
          <span>Roriz, Santo Tirso · Portugal</span>
          <span>www.dsc-texteis.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
