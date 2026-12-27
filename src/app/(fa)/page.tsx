import type { Metadata } from "next";
import { buildMetadata } from "@/config/seo";
import { PortfolioPage } from "@/components/PortfolioPage";

export const metadata: Metadata = buildMetadata("fa");

export default function PersianHomePage() {
  return <PortfolioPage locale="fa" />;
}
