import type { Metadata } from "next";
import ConsultingPageContent from "@/components/ConsultingPageContent";
import { getAlternates } from "@/lib/i18n";

const title = "Yapay Zeka Danışmanlığı: RAG ve Yapay Zeka Ajanları";
const description =
  "Microsoft Azure ve Google Cloud üzerinde kapsamı net yapay zeka danışmanlığı: RAG ve ajan değerlendirmesi, kavram kanıtı ve fırsat analizi. Uzaktan veya yerinde.";

export const metadata: Metadata = {
  title,
  description,
  alternates: getAlternates("/consulting", "tr"),
  openGraph: {
    title,
    description,
    type: "website",
    locale: "tr_TR",
    url: "/tr/danismanlik",
  },
};

export default function TurkishConsultingPage() {
  return <ConsultingPageContent locale="tr" />;
}
