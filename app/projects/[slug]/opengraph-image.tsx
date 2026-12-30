import { getAllProjects, getProjectBySlug } from "@/lib/projects";
import { createOgImage, ogSize } from "@/lib/og";

export const alt = "Project by Mehmet Şimşek";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllProjects().map(({ slug }) => ({ slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  return createOgImage(
    project?.category ?? "Project",
    project?.title ?? "Mehmet Şimşek",
  );
}
