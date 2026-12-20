import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The asset doesn't depend on the request, so it is read once.
const logo = await readFile(join(process.cwd(), "src/assets/brand/grandie-logo.jpg"), "base64");
const logoSrc = `data:image/jpeg;base64,${logo}`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 80px",
          background: "radial-gradient(circle at 78% 50%, #3a0b10 0%, #0b0c0e 60%)",
          color: "#f3f4f6",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ display: "flex", fontSize: 28, color: "#e4202d", fontWeight: 700, letterSpacing: 2 }}>
            FREE FOR macOS AND WINDOWS
          </div>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 800, marginTop: 16, lineHeight: 1.05 }}>
            {site.name}
          </div>
          <div style={{ display: "flex", fontSize: 34, color: "#aaafb8", marginTop: 24, lineHeight: 1.3 }}>
            A coach that shows you on the board. Study openings, patterns and endgames.
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#8f95a1", marginTop: 40 }}>
            v{site.version} · by {site.company.name}
          </div>
        </div>
        <img
          src={logoSrc}
          alt=""
          width={320}
          height={480}
          style={{ borderRadius: 28, border: "2px solid rgba(255,255,255,0.12)" }}
        />
      </div>
    ),
    { ...size },
  );
}
