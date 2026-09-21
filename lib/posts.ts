import fs from "fs";
import path from "path";
import matter from "gray-matter";

function calculateReadingTime(content: string): string {
  const words = content
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const wordsPerMinute = 200;
  const minutes = Math.max(1, Math.ceil(words / wordsPerMinute));

  return `${minutes} min read`;
}

const alternativePostsDirectories = [
  path.join(process.cwd(), "components", "content", "blog"),
  path.join(process.cwd(), "content", "blog"),
];

const postsDirectory =
  alternativePostsDirectories.find((directory) =>
    fs.existsSync(/* turbopackIgnore: true */ directory)
  ) ?? alternativePostsDirectories[0];

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  tags: string[];
  readingTime: string;
  content: string;
};

export function getAllPosts(): BlogPost[] {
  const fileNames = fs.existsSync(/* turbopackIgnore: true */ postsDirectory)
    ? fs.readdirSync(/* turbopackIgnore: true */ postsDirectory)
    : [];

  const posts = fileNames
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx$/, "");
      const fullPath = path.join(/* turbopackIgnore: true */ postsDirectory, fileName);
      const fileContents = fs.readFileSync(/* turbopackIgnore: true */ fullPath, "utf8");
      const { data, content } = matter(fileContents);

      return {
        slug,
        title: data.title ?? "",
        description: data.description ?? "",
        date: data.date ?? "",
        category: data.category ?? "",
        tags: Array.isArray(data.tags) ? data.tags : [],
        readingTime: calculateReadingTime(content),
        content,
      };
    });

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getPostBySlug(slug: string): BlogPost | null {
  const fullPath = path.join(/* turbopackIgnore: true */ postsDirectory, `${slug}.mdx`);

  if (!fs.existsSync(/* turbopackIgnore: true */ fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(/* turbopackIgnore: true */ fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    slug,
    title: data.title ?? "",
    description: data.description ?? "",
    date: data.date ?? "",
    category: data.category ?? "",
    tags: Array.isArray(data.tags) ? data.tags : [],
    readingTime: calculateReadingTime(content),
    content,
  };
}
export function getRelatedPosts(
  currentPost: BlogPost,
  limit = 3
): BlogPost[] {
  const posts = getAllPosts();

  return posts
    .filter((post) => post.slug !== currentPost.slug)
    .map((post) => {
      const sharedTags = post.tags.filter((tag) =>
        currentPost.tags.includes(tag)
      ).length;

      const sameCategory =
        post.category === currentPost.category ? 2 : 0;

      return {
        post,
        relevance: sharedTags + sameCategory,
      };
    })
    .filter((item) => item.relevance > 0)
    .sort((a, b) => b.relevance - a.relevance)
    .slice(0, limit)
    .map((item) => item.post);
}