import { ImageResponse } from "next/og";

import { SITE_CONFIG } from "@/data/site";

export const alt = `${SITE_CONFIG.name} — Developer Portfolio`;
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
          backgroundColor: "#F5F0E6",
          padding: "56px",
          fontFamily: "sans-serif",
          color: "#171717",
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
            }}
          >
            <div
              style={{
                width: "56px",
                height: "56px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#E9FF75",
                border: "3px solid #000000",
                borderRadius: "8px",
                fontSize: "24px",
                fontWeight: 800,
              }}
            >
              {SITE_CONFIG.initials}
            </div>
            <div style={{ fontSize: "24px", fontWeight: 700 }}>
              {SITE_CONFIG.name}
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#FFFFFF",
              border: "3px solid #000000",
              borderRadius: "8px",
              padding: "10px 18px",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            {SITE_CONFIG.degree}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            backgroundColor: "#FFFFFF",
            border: "4px solid #000000",
            borderRadius: "10px",
            padding: "40px",
            boxShadow: "10px 10px 0px 0px #000000",
          }}
        >
          <div
            style={{
              fontSize: "52px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            {SITE_CONFIG.headline}
          </div>
          <div style={{ fontSize: "24px", color: "#4A4A45", lineHeight: 1.4 }}>
            {SITE_CONFIG.intro}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "20px",
            fontWeight: 700,
          }}
        >
          <span>Full-Stack · Backend · AI/LLMs · WebXR</span>
          <span>github.com/PranavUnde-07</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
