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
          background:
            "linear-gradient(135deg, #F4F7FA 0%, #FFFFFF 55%, #FFEFD7 100%)",
          color: "#1A2530",
          padding: "52px 64px",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        {/* Top Navy & Gold Editorial Ribbon */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "10px",
            background:
              "linear-gradient(90deg, #1E466E 0%, #B6914B 50%, #1E466E 100%)",
          }}
        />

        {/* Subtle Inner Frame Border */}
        <div
          style={{
            position: "absolute",
            top: "24px",
            left: "24px",
            right: "24px",
            bottom: "24px",
            borderRadius: "24px",
            border: "1.5px solid #DFE2EC",
            pointerEvents: "none",
          }}
        />

        {/* Header Row: Brand Crest + Free 1-to-1 Demo Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <div
              style={{
                width: "88px",
                height: "88px",
                borderRadius: "20px",
                backgroundColor: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "8px",
                border: "2px solid #B6914B",
                boxShadow: "0 8px 24px rgba(30, 70, 110, 0.08)",
              }}
            >
              <img
                src={logoBase64}
                alt="V3 Future Academy"
                width={70}
                height={70}
                style={{ objectFit: "contain" }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "34px",
                  fontWeight: 700,
                  color: "#1E466E",
                  letterSpacing: "-0.4px",
                }}
              >
                V3 Future Academy
              </span>
              <span
                style={{
                  fontSize: "15px",
                  fontFamily: "sans-serif",
                  color: "#785918",
                  letterSpacing: "3.5px",
                  fontWeight: 700,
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
              backgroundColor: "#1E466E",
              color: "#FFFFFF",
              fontSize: "18px",
              fontWeight: 700,
              fontFamily: "sans-serif",
              border: "2px solid #B6914B",
            }}
          >
            Free 30-Min 1-to-1 Demo
          </div>
        </div>

        {/* Center Editorial Headline & Subheadline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "1000px",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "52px",
              lineHeight: 1.2,
              fontWeight: 700,
              color: "#1E466E",
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <span>Personalized</span>
              <span style={{ color: "#B6914B", fontStyle: "italic" }}>
                1-to-1 Online Learning
              </span>
            </div>
            <div>That Shapes Tomorrow’s Scholars</div>
          </div>
          <div
            style={{
              fontSize: "23px",
              lineHeight: 1.4,
              fontFamily: "sans-serif",
              color: "#42474E",
            }}
          >
            KG to Grade 12 (CBSE · ICSE · IGCSE · IB · State) · V3 Bloom KG · V3 Noor Quran
          </div>
        </div>

        {/* Bottom Program Pills + Domain */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1.5px solid #DFE2EC",
            paddingTop: "22px",
            fontFamily: "sans-serif",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", gap: "14px" }}>
            <span
              style={{
                padding: "9px 20px",
                borderRadius: "999px",
                backgroundColor: "#FFFFFF",
                border: "1.5px solid #1E466E",
                color: "#1E466E",
                fontSize: "16px",
                fontWeight: 700,
              }}
            >
              1-to-1 Tuition (KG–12th)
            </span>
            <span
              style={{
                padding: "9px 20px",
                borderRadius: "999px",
                backgroundColor: "#FFEFD7",
                border: "1.5px solid #B6914B",
                color: "#271900",
                fontSize: "16px",
                fontWeight: 700,
              }}
            >
              V3 Bloom · Online KG
            </span>
            <span
              style={{
                padding: "9px 20px",
                borderRadius: "999px",
                backgroundColor: "#E8F1FF",
                border: "1.5px solid #4E6E8E",
                color: "#0D3350",
                fontSize: "16px",
                fontWeight: 700,
              }}
            >
              V3 Noor · Quran
            </span>
          </div>
          <span
            style={{
              fontSize: "19px",
              color: "#1E466E",
              fontWeight: 700,
              letterSpacing: "0.3px",
            }}
          >
            www.v3futureacademy.com
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
