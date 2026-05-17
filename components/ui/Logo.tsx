"use client";

import Link from "next/link";
import { FaBlog } from "react-icons/fa6";

export default function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2"
    >
      {/* ICON */}
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-md">
        <FaBlog className="text-lg" />
      </div>

      {/* TEXT */}
      <span className="font-heading text-2xl font-extrabold text-secondary">
        NextBlog
      </span>
    </Link>
  );
}