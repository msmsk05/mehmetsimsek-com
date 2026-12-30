import { createOgImage, ogSize } from "@/lib/og";

export const alt = "Kapsamı net yapay zeka danışmanlığı";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return createOgImage("Danışmanlık", "Kapsamı net yapay zeka danışmanlığı");
}
