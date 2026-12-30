import fs from "fs";
import path from "path";
import matter from "gray-matter";

const projectsDirectory = path.join(
  process.cwd(),
  "components",
  "content",
  "projects"
);

export type Project = {
  slug: string;
  title: string;
  description: string;
  category: string;
  featured: boolean;
  published: boolean;
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
  coverImage?: string;
  architectureImage?: string;

  videoUrl?: string;
  videoThumbnail?: string;
  videoDuration?: string;

  content: string;
};

export function getAllProjects(): Project[] {
  const fileNames = fs.readdirSync(projectsDirectory);

  return fileNames
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx$/, "");

      const fullPath = path.join(
        projectsDirectory,
        fileName
      );

      const fileContents = fs.readFileSync(
        fullPath,
        "utf8"
      );

      const { data, content } = matter(fileContents);

      return {
        slug,
        title: data.title ?? "",
        description: data.description ?? "",
        category: data.category ?? "",
        featured: data.featured === true,
        published: data.published !== false,
        technologies: Array.isArray(data.technologies)
  ? data.technologies
  : [],
githubUrl: data.githubUrl || undefined,
demoUrl: data.demoUrl || undefined,
coverImage: data.coverImage || undefined,
architectureImage: data.architectureImage || undefined,

videoUrl: data.videoUrl || undefined,
videoThumbnail: data.videoThumbnail || undefined,
videoDuration: data.videoDuration || undefined,

content,
      };
    })
    .filter((project) => project.published);
}

export function getFeaturedProjects(): Project[] {
  return getAllProjects().filter(
    (project) => project.featured
  );
}

// The showcase stays hidden until at least one featured project has a video.
export function hasShowcase(): boolean {
  return getFeaturedProjects().some((project) => project.videoUrl);
}

export function getProjectBySlug(
  slug: string
): Project | null {
  const fullPath = path.join(
    projectsDirectory,
    `${slug}.mdx`
  );

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(
    fullPath,
    "utf8"
  );

  const { data, content } = matter(fileContents);

  // Set "published: false" in a project's front matter to hide it.
  if (data.published === false) {
    return null;
  }

  return {
    slug,
    title: data.title ?? "",
    description: data.description ?? "",
    category: data.category ?? "",
    featured: data.featured === true,
    published: data.published !== false,
    technologies: Array.isArray(data.technologies)
  ? data.technologies
  : [],
githubUrl: data.githubUrl || undefined,
demoUrl: data.demoUrl || undefined,
coverImage: data.coverImage || undefined,
architectureImage: data.architectureImage || undefined,

videoUrl: data.videoUrl || undefined,
videoThumbnail: data.videoThumbnail || undefined,
videoDuration: data.videoDuration || undefined,

content,
  };
}
export function getOtherProjects(
  currentSlug: string,
  limit = 2
): Project[] {
  return getAllProjects()
    .filter((project) => project.slug !== currentSlug)
    .slice(0, limit);
}