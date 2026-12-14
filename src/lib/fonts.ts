import { Inter } from "next/font/google";

/** BeeHub's own typeface — used only inside case-study content (type specimens, component demos). */
export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});
