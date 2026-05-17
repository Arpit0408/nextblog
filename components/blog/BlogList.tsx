import BlogCard from "./BlogCard";

export default function BlogList({ blogs }: any) {
  return (
    <section className="my-10">
<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 py-10 bg-red-200">      {blogs.map((blog: any) => (
        <BlogCard key={blog.id} blog={blog} />
      ))}
    </div>
    </section>
  );
}