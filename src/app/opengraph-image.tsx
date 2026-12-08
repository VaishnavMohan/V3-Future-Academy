import { ImageResponse } from "next/og";
import { promises as fs } from "fs";
import path from "path";

export const alt =
  "V3 Future Academy — 1-to-1 Online Tuition, V3 Bloom KG School & V3 Noor Quran Classes";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logoBuffer = await fs.readFile(
    path.join(process.cwd(), "public", "images", "logo.png")
  );
  const logoBase64 = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #1A2530 0%, #1E466E 55%, #163656 100%)",
          color: "#FFFFFF",
          padding: "56px 64px",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        {/* Top Gold Accent Bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "10px",
            background: "linear-gradient(90deg, #B6914B 0%, #FFEFD7 50%, #B6914B 100%)",
          }}
        />

        {/* Header Row: Crest + Brand */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <div
              style={{
                width: "88px",
                height: "88px",
                borderRadius: "18px",
                backgroundColor: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "8px",
                border: "3px solid #B6914B",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logoBase64}
                alt="V3 Future Academy"
                width={72}
                height={72}
                style={{ objectFit: "contain" }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "34px",
                  fontWeight: 700,
                  color: "#FFFFFF",
                  letterSpacing: "-0.5px",
                }}
              >
                V3 Future Academy
              </span>
              <span
                style={{
                  fontSize: "16px",
                  fontFamily: "sans-serif",
                  color: "#FFEFD7",
                  letterSpacing: "4px",
                  marginTop: "4px",
                }}
              >
                VISION · VALUES · VICTORY
              </span>
            </div>
          </div>

          <div
            style={{
              padding: "12px 24px",
              borderRadius: "999px",
              backgroundColor: "#B6914B",
              color: "#1A2530",
              fontSize: "18px",
              fontWeight: 700,
              fontFamily: "sans-serif",
            }}
          >
            Free 30-Min 1-to-1 Demo
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "54px",
              lineHeight: 1.14,
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            Personalized 1-to-1 Online Learning That Shapes Tomorrow’s Scholars
          </div>
          <div
            style={{
              fontSize: "22px",
              lineHeight: 1.4,
              fontFamily: "sans-serif",
              color: "#D2E4FF",
            }}
          >
            CBSE · ICSE · IGCSE · IB · State Boards · V3 Bloom (Online KG) · V3 Noor (Quran)
          </div>
        </div>

        {/* Bottom Program Pills */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(138, 166, 193, 0.35)",
            paddingTop: "22px",
            fontFamily: "sans-serif",
          }}
        >
          <div style={{ display: "flex", gap: "14px" }}>
            <span
              style={{
                padding: "8px 18px",
                borderRadius: "999px",
                backgroundColor: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(182,145,75,0.5)",
                color: "#FFEFD7",
                fontSize: "16px",
                fontWeight: 600,
              }}
            >
              1-to-1 Tuition (KG–12th)
            </span>
            <span
              style={{
                padding: "8px 18px",
                borderRadius: "999px",
                backgroundColor: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(182,145,75,0.5)",
                color: "#FFEFD7",
                fontSize: "16px",
                fontWeight: 600,
              }}
            >
              V3 Bloom (KG School)
            </span>
            <span
              style={{
                padding: "8px 18px",
                borderRadius: "999px",
                backgroundColor: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(182,145,75,0.5)",
                color: "#FFEFD7",
                fontSize: "16px",
                fontWeight: 600,
              }}
            >
              V3 Noor (Quran)
            </span>
          </div>
          <span style={{ fontSize: "18px", color: "#D2E4FF", fontWeight: 600 }}>
            v3futureacademy.com
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
