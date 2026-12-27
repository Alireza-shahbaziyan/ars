import { Inter, Inter_Tight, Vazirmatn } from "next/font/google";

/**
 * Central font setup. Applied through CSS variables so that the
 * language-specific typography (see `src/styles/globals.css`) can pick
 * between the Latin display family and the Persian family automatically.
 */
export const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-vazirmatn",
  display: "swap",
});

/** Space-separated font variables to place on the root element. */
export const fontVariables = `${interTight.variable} ${inter.variable} ${vazirmatn.variable}`;
