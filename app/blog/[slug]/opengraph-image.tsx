import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { createOgImage, ogSize } from "@/lib/og";

export const alt = "Article by Mehmet Şimşek";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  return createOgImage(
    post?.category ?? "Article",
    post?.title ?? "Mehmet Şimşek",
  );
}
