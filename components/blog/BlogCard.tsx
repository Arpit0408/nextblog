import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";

export default function BlogCard({ blog }: any) {
  const t = useTranslations();

  return (
    <div className="group overflow-hidden rounded-[28px] bg-white shadow-[0_10px_40px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
      
      {/* IMAGE */}
      <div className="relative overflow-hidden">
        <Image
          src={blog.image}
          alt={t(blog.titleKey)}
          width={500}
          height={320}
          className="h-[260px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* CONTENT */}
      <div className="p-6 md:p-7">
        
        {/* CATEGORY + DATE */}
        <div className="mb-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-gray-400">
          <span className="text-purple-600">Development</span>
          <span>•</span>
          <span>16 March 2023</span>
        </div>

        {/* TITLE */}
        <h3 className="mb-4 text-2xl font-bold leading-[1.3] text-[#171717] transition-colors duration-300 group-hover:text-purple-600">
          {t(blog.titleKey)}
        </h3>

        {/* DESCRIPTION */}
        <p className="mb-6 line-clamp-3 text-[15px] leading-7 text-gray-500">
          {t(blog.descriptionKey)}
        </p>

        {/* BUTTON */}
        <Link
          href={`/blog/${blog.slug}`}
          className="inline-flex items-center gap-2 rounded-xl border border-purple-500 px-5 py-3 text-sm font-semibold text-purple-600 transition-all duration-300 hover:bg-purple-600 hover:text-white"
        >
          {t("blog.readMore")}
        </Link>
      </div>
    </div>
  );
}