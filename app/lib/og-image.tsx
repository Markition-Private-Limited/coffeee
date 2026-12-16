import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { loadGoogleFont } from "./og-font";

export const ogImageSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

// Reads the real logo's path data straight from the brand asset, so the
// share image always matches whatever logo.svg currently holds.
function getLogoPath() {
  const svg = fs.readFileSync(path.join(process.cwd(), "public/assets/logo.svg"), "utf8");
  const match = svg.match(/<path fill="currentColor"[^>]*d="([^"]+)"/);
  if (!match) throw new Error("Could not read the Coffee Planet logo path from logo.svg");
  return match[1];
}

export async function renderOgImage({ pageName, tagline }: { pageName: string; tagline: string }) {
  const [logoPath, kumbhBold] = await Promise.all([
    Promise.resolve(getLogoPath()),
    loadGoogleFont("Kumbh+Sans", 700, `${pageName}${tagline}`),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#fafafa",
          padding: "80px",
        }}
      >
        <svg viewBox="78 376 1331 778" width={260} height={152} style={{ marginBottom: 56 }}>
          <path fill="#111111" d={logoPath} />
        </svg>
        <div
          style={{
            display: "flex",
            fontSize: 72,
            fontFamily: "Kumbh Sans",
            fontWeight: 700,
            color: "#111111",
            textAlign: "center",
            lineHeight: 1.1,
          }}
        >
          {pageName}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 34,
            fontFamily: "Kumbh Sans",
            fontWeight: 700,
            color: "#242021",
            textAlign: "center",
          }}
        >
          {tagline}
        </div>
      </div>
    ),
    {
      ...ogImageSize,
      fonts: [{ name: "Kumbh Sans", data: kumbhBold, weight: 700, style: "normal" }],
    },
  );
}
