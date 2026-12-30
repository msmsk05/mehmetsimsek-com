import type { Metadata } from "next";
import PrivacyPageContent from "@/components/PrivacyPageContent";
import { getAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Gizlilik Bildirimi",
  description: "msimsek.nl kişisel verileri nasıl işler ve haklarınız nelerdir?",
  alternates: getAlternates("/privacy", "tr"),
};

export default function TurkishPrivacyPage() {
  return <PrivacyPageContent locale="tr" />;
}
