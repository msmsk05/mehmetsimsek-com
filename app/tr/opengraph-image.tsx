import { createOgImage, ogSize } from "@/lib/og";

export const alt = "Ekibiniz için uygulamalı yapay zeka eğitimi ve danışmanlığı";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return createOgImage("Eğitim ve Danışmanlık", "Ekibiniz için uygulamalı yapay zeka eğitimi ve danışmanlığı");
}
