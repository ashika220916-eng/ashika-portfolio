import { OG_SIZE, renderOg } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = `Work — ${site.name}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ title: "Selected work", kicker: "./work" });
}
