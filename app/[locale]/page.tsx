"use client";

import { useTranslations } from "next-intl";
import HeroSection from "@/components/sections/HeroSection";
import BlogList from "@/components/blog/BlogList";
import { getBlogs } from "@/lib/blogs";

export default function Home() {
  const t = useTranslations("Home");
   const blogs = getBlogs();

  return (
    <div>
      <HeroSection />
      <BlogList blogs={blogs.slice(0, 3)} />
    </div>
  );
}