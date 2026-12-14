import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const OG_SIZE = { width: 1200, height: 630 };

/** Shared OpenGraph card: paper background, ink type in General Sans, mono meta line. */
export async function renderOg({ title, kicker }: { title: string; kicker: string }): Promise<ImageResponse> {
  const fontDir = path.join(process.cwd(), "src", "fonts", "og");
  const [semibold, medium] = await Promise.all([
    readFile(path.join(fontDir, "GeneralSans-Semibold.ttf")),
    readFile(path.join(fontDir, "GeneralSans-Medium.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background: "#f3f2ee",
          color: "#2b2b2a",
          fontFamily: "General Sans",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, fontWeight: 500, letterSpacing: 2, textTransform: "uppercase", color: "#5c5b59" }}>
          <span>{kicker}</span>
          <span>{site.location.coordinates}</span>
        </div>
        <div style={{ display: "flex", fontSize: title.length > 24 ? 92 : 132, fontWeight: 600, lineHeight: 0.95, letterSpacing: -4 }}>
          {title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderTop: "1px solid #2b2b2a1a", paddingTop: 24 }}>
          <span style={{ fontSize: 34, fontWeight: 600 }}>{site.name}</span>
          <span style={{ fontSize: 22, fontWeight: 500, color: "#5c5b59" }}>
            {site.titleLong} · {site.location.city} ✳
          </span>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "General Sans", data: semibold, weight: 600, style: "normal" },
        { name: "General Sans", data: medium, weight: 500, style: "normal" },
      ],
    },
  );
}
