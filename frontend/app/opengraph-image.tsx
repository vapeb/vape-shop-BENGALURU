import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Vape Shop Bangalore — Authentic Vapes, Pods & Same-Day Delivery";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

function getBrandIconDataUri(): string {
  const filePath = join(process.cwd(), "public", "images", "brand-icon.jpg");
  const base64 = readFileSync(filePath).toString("base64");
  return `data:image/jpeg;base64,${base64}`;
}

export default function OpenGraphImage() {
  const iconSrc = getBrandIconDataUri();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "linear-gradient(135deg, #ffffff 0%, #fff1f2 55%, #fee2e2 100%)",
          borderTop: "14px solid #dc2626",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            maxWidth: "700px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <span
              style={{
                fontSize: "24px",
                fontWeight: 800,
                color: "#111827",
                letterSpacing: "1px",
              }}
            >
              VAPE SHOP
            </span>
            <span
              style={{
                fontSize: "20px",
                fontWeight: 800,
                color: "#dc2626",
                letterSpacing: "2px",
              }}
            >
              BENGALURU
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                fontSize: "52px",
                fontWeight: 800,
                lineHeight: 1.12,
                color: "#111827",
              }}
            >
              <span>Authentic Vapes, Pods &amp;&nbsp;</span>
              <span style={{ color: "#dc2626" }}>30-60 Min Delivery</span>
            </div>
            <div style={{ fontSize: "24px", color: "#4b5563" }}>
              100% QR-Verified Devices • Discreet Packaging • Express Bangalore Dispatch
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: "16px",
              fontSize: "18px",
              fontWeight: 700,
              color: "#991b1b",
            }}
          >
            <span>Indiranagar</span>
            <span>•</span>
            <span>Koramangala</span>
            <span>•</span>
            <span>Whitefield</span>
            <span>•</span>
            <span>HSR Layout</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "340px",
            height: "340px",
            borderRadius: "48px",
            overflow: "hidden",
            boxShadow: "0 20px 50px rgba(220, 38, 38, 0.2)",
            border: "4px solid #fecaca",
            background: "#000000",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={iconSrc}
            alt="Vape Shop Bengaluru Icon"
            width={340}
            height={340}
            style={{ objectFit: "cover" }}
          />
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
