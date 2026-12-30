import type { Metadata } from "next";
import ConsultingPageContent from "@/components/ConsultingPageContent";
import { getAlternates } from "@/lib/i18n";

const title = "AI Consulting: RAG, Agents & Evaluation";
const description =
  "Fixed-scope AI consulting on Microsoft Azure and Google Cloud: RAG and agent evaluation reviews, proofs of concept and AI opportunity scans. Remote or on site.";

export const metadata: Metadata = {
  title,
  description,
  alternates: getAlternates("/consulting", "en"),
  openGraph: { title, description, type: "website", url: "/consulting" },
};

export default function ConsultingPage() {
  return <ConsultingPageContent locale="en" />;
}
