import blogs from "@/data/blogs.json";

export function getBlogs() {
  return blogs;
}

export function getBlogBySlug(slug: string) {
  return blogs.find((blog) => blog.slug === slug);
}