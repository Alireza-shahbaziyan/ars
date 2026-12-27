import { Inter } from "next/font/google";
import localFont from "next/font/local";

/**
 * Central font setup. Applied through CSS variables so that the
 * language-specific typography (see `src/styles/globals.css`) picks
 * Kahroba for Persian and Inter for English automatically.
 */

/** English typography (display + body). */
export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

/**
 * Persian typography — Kahroba family (`src/assets/kahrobah/`).
 * The design's type scale uses weights 400–800, so the five matching
 * faces (RG / M / SB / B / EB) are loaded instead of the full family.
 */
export const kahroba = localFont({
  src: [
    { path: "../assets/kahrobah/Kahroba-FD-RG.woff2", weight: "400", style: "normal" },
    { path: "../assets/kahrobah/Kahroba-FD-M.woff2", weight: "500", style: "normal" },
    { path: "../assets/kahrobah/Kahroba-FD-SB.woff2", weight: "600", style: "normal" },
    { path: "../assets/kahrobah/Kahroba-FD-B.woff2", weight: "700", style: "normal" },
    { path: "../assets/kahrobah/Kahroba-FD-EB.woff2", weight: "800", style: "normal" },
  ],
  display: "swap",
  variable: "--font-kahroba",
  fallback: ["Tahoma", "Arial"],
});

/** Space-separated font variables to place on the root element. */
export const fontVariables = `${inter.variable} ${kahroba.variable}`;
