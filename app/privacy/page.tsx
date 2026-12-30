import type { Metadata } from "next";
import PrivacyPageContent from "@/components/PrivacyPageContent";
import { getAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Privacy Statement",
  description: "How msimsek.nl processes personal data, and what your rights are.",
  alternates: getAlternates("/privacy", "en"),
};

export default function PrivacyPage() {
  return <PrivacyPageContent locale="en" />;
}
