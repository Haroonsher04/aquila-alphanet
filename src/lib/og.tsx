import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

const asset = async (file: string) =>
  `data:image/png;base64,${(await readFile(join(process.cwd(), "public/brand", file))).toString("base64")}`;

/** Social preview image (LinkedIn, WhatsApp, X, Facebook). "alphanet" = dark brand look, "aquila" = Aquila EHR/PMS look. */
export async function ogImage({ theme, title, subtitle }: { theme: "alphanet" | "aquila"; title: string; subtitle: string }) {
  if (theme === "aquila") {
    const mark = await asset("aquila-mark.png");
    return new ImageResponse(
      (
        <div style={{ width: "100%", height: "100%", display: "flex", background: "#ffffff", padding: 28 }}>
          <div
            style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", border: "4px solid #d7333f", padding: "48px 56px", background: "#fdf3f3" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
              <img src={mark} width={96} height={89} />
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ fontSize: 40, fontWeight: 800, color: "#17233f" }}>Aquila EHR/PMS</div>
                <div style={{ fontSize: 22, color: "#d7333f" }}>by AlphaNets Solutions</div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ fontSize: 62, fontWeight: 800, lineHeight: 1.05, color: "#17233f", maxWidth: 1000 }}>{title}</div>
              <div style={{ fontSize: 28, color: "#3c4458", maxWidth: 980 }}>{subtitle}</div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#5a6270" }}>
              <span>For US clinics, hospitals and medical practices</span>
              <span style={{ color: "#d7333f" }}>alphanetssolutions.com</span>
            </div>
          </div>
        </div>
      ),
      OG_SIZE,
    );
  }
  const mark = await asset("alphanet-mark.png");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          color: "#eaf2ff",
          backgroundColor: "#04070f",
          backgroundImage: "radial-gradient(circle at 85% 20%, rgba(47,123,255,0.45), rgba(4,7,15,0) 45%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img src={mark} width={84} height={63} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 38, fontWeight: 800 }}>AlphaNets Solutions</div>
            <div style={{ fontSize: 18, letterSpacing: 6, color: "#8ea3c7" }}>HASH LLC</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.05, maxWidth: 1040 }}>{title}</div>
          <div style={{ fontSize: 28, color: "#9fb2d4", maxWidth: 1000 }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#8ea3c7" }}>
          <span>11+ years · 50+ apps delivered</span>
          <span style={{ color: "#22d3ee" }}>alphanetssolutions.com</span>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
