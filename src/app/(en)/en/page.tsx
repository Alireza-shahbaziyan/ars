import type { Metadata } from "next";
import { buildMetadata } from "@/config/seo";
import { PortfolioPage } from "@/components/PortfolioPage";

export const metadata: Metadata = buildMetadata("en");

export default function EnglishHomePage() {
  return <PortfolioPage locale="en" />;
}
