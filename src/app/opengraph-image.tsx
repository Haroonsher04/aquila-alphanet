import { ImageResponse } from "next/og";

/** Default social share image (1200×630) for every page that does not set its own. */
export const alt = "AlphaNet Solutions — Software Development & Healthcare Technology";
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
          padding: "72px 80px",
          background: "linear-gradient(135deg, #0B1F4B 0%, #0A4FD6 70%, #12B5EA 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: -1 }}>AlphaNet Solutions</div>
          <div style={{ fontSize: 20, letterSpacing: 8, opacity: 0.8, marginTop: 8 }}>SOLUTIONS · HASH LLC</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.08, letterSpacing: -2, maxWidth: 980 }}>
            We Don&apos;t Just Build Software. We Build Digital Market Leaders.
          </div>
          <div style={{ fontSize: 26, marginTop: 24, opacity: 0.9 }}>
            Custom software · Healthcare IT & EHR · RCM · Cloud & DevOps · AI automation
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, opacity: 0.85 }}>IDEAS | TECHNOLOGY | IMPACT</div>
      </div>
    ),
    size,
  );
}
