import { createOgImage, ogSize } from "@/lib/og";

export const alt = "AI consulting with a clear scope and a useful result";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return createOgImage("Consulting", "AI consulting with a clear scope and a useful result");
}
