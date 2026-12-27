import type { Viewport } from "next";
import { fontVariables } from "@/config/fonts";
import "@/styles/globals.css";

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
};

/**
 * English root layout — alternate language (`/en`), LTR.
 */
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" className={`${fontVariables} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
