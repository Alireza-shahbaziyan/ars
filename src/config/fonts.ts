import { Inter } from "next/font/google";
import localFont from "next/font/local";

/**
 * Central font setup. Applied through CSS variables so that the
 * language-specific typography (see `src/styles/globals.css`) picks
 * Gofteh for Persian and Inter for English automatically.
 */

/** English typography (display + body). */
export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

/** Persian typography — local Gofteh Heavy with Farsi numerals. */
export const goftehFa = localFont({
  src: "../assets/GoftehFaNumWeb-Heavy.woff",
  // Single static face; the declared range prevents synthetic bolding.
  weight: "400 900",
  display: "swap",
  variable: "--font-gofteh-fa",
  fallback: ["Tahoma", "Arial"],
});

/** Space-separated font variables to place on the root element. */
export const fontVariables = `${inter.variable} ${goftehFa.variable}`;
