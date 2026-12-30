import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { hasShowcase } from "@/lib/projects";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
  process.env.SITE_URL || "http://localhost:3000"
),
  title: {
    default: "Mehmet Şimşek | AI Architect & Generative AI Expert",
    template: "%s | Mehmet Şimşek",
  },

  description:
    "AI Architect and consultant specializing in generative AI, intelligent agents, enterprise AI, RAG systems and modern cloud AI platforms.",

  keywords: [
    "AI Architect",
    "Generative AI",
    "Agentic AI",
    "AI Agents",
    "Enterprise AI",
    "RAG",
    "Retrieval Augmented Generation",
    "AI Strategy",
    "Azure AI",
    "Google Vertex AI",
  ],

  authors: [
    {
      name: "Mehmet Şimşek",
    },
  ],

  creator: "Mehmet Şimşek",

  openGraph: {
    title: "Mehmet Şimşek | AI Architect & Generative AI Expert",
    description:
      "AI architecture, generative AI, intelligent agents, enterprise AI and practical insights for building production-ready AI solutions.",
    type: "website",
    locale: "en_US",
    siteName: "Mehmet Şimşek",
  },

  twitter: {
    card: "summary_large_image",
    title: "Mehmet Şimşek | AI Architect & Generative AI Expert",
    description:
      "AI architecture, generative AI, intelligent agents and enterprise AI.",
  },
  alternates: {
  canonical: "/",
},
};
const siteUrl =
  process.env.SITE_URL || "http://localhost:3000";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mehmet Şimşek",
  url: siteUrl,
  sameAs: [
    "https://www.linkedin.com/in/m-simsek/",
    "https://github.com/msmsk05",
  ],
  jobTitle: "AI Architect",
  knowsAbout: [
    "Artificial Intelligence",
    "Generative AI",
    "Agentic AI",
    "AI Agents",
    "Enterprise AI",
    "Retrieval-Augmented Generation",
    "AI Architecture",
    "Azure AI",
    "Google Vertex AI",
  ],
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
  lang="en"
  data-scroll-behavior="smooth"
  className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
>
      <body
  suppressHydrationWarning
  className="min-h-full flex flex-col"
>
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
    }}
  />

  <Navbar showShowcase={hasShowcase()} />

  <main className="flex-1">
    {children}
  </main>

  <Footer />
</body>
    </html>
  );
}