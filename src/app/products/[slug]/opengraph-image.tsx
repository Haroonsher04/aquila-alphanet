import { ImageResponse } from "next/og";
import { PRODUCTS, productBySlug } from "@/content/products";

/** Per-product social share image. Aquila is printed on its claim-form red; the rest on AlphaNet blue. */
export const alt = "AlphaNet Solutions product";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ProductOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const link = productBySlug((await params).slug);
  const p = link ? PRODUCTS[link.key] : null;
  const aquila = link?.key === "aquila";
  const name = p?.name ?? "AlphaNet Solutions";
  const line = link?.tag ?? "";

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
          background: aquila ? "#FDF2F2" : "linear-gradient(135deg, #0B1F4B 0%, #0A4FD6 75%, #12B5EA 100%)",
          color: aquila ? "#1B2440" : "white",
          border: aquila ? "14px solid #D7333F" : "none",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 4, color: aquila ? "#C42B37" : "white", opacity: aquila ? 1 : 0.85 }}>
          {aquila ? "CLOUD EHR · PRACTICE MANAGEMENT · BILLING / RCM · AI" : "ALPHANET SOLUTIONS"}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 900, letterSpacing: -3, lineHeight: 1, color: aquila ? "#D7333F" : "white" }}>{name}</div>
          <div style={{ fontSize: 32, marginTop: 28, maxWidth: 1000, lineHeight: 1.3 }}>{line}</div>
        </div>
        <div style={{ display: "flex", fontSize: 24, opacity: 0.85 }}>
          {aquila ? "For US practices, clinics and hospitals · by AlphaNet Solutions" : "alphanetssolutions.com"}
        </div>
      </div>
    ),
    size,
  );
}
