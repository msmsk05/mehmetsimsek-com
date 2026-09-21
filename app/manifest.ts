import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mehmet Şimşek | AI Architect",
    short_name: "Mehmet Şimşek",

    description:
      "AI Architect and consultant specializing in generative AI, intelligent agents, enterprise AI, RAG systems and modern cloud AI platforms.",

    start_url: "/",
    display: "standalone",

    background_color: "#fafafa",
    theme_color: "#2563eb",
  };
}