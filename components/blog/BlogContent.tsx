import BlogList from "@/components/blog/BlogList";
import { getBlogs } from "@/lib/blogs";

export default function BlogPage() {
  return <BlogList blogs={getBlogs()} />;
}
