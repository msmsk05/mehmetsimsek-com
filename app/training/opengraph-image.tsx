import { createOgImage, ogSize } from "@/lib/og";

export const alt = "Practical AI, Cloud & Agentic AI Training";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return createOgImage("Training", "Practical AI, Cloud & Agentic AI Training");
}
