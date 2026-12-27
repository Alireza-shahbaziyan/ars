import type { Viewport } from "next";
import { fontVariables } from "@/config/fonts";
import "@/styles/globals.css";

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
};

/**
 * Persian root layout — default language (`/`), RTL.
 */
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl" className={`${fontVariables} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
