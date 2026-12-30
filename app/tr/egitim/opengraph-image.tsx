import { createOgImage, ogSize } from "@/lib/og";

export const alt = "Kurumsal yapay zeka eğitimleri";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return createOgImage("Eğitim", "Kurumsal yapay zeka eğitimleri");
}
