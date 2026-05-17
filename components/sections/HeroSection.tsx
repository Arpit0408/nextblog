"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";

export default function HeroSection() {
  const t = useTranslations("home");

  return (
    <section className="relative overflow-hidden bg-primary h-[100vh] flex items-center">
      {/* TOP SHAPE */}
      <div className="absolute top-0 left-0 opacity-20">
        <div className="h-52 w-52 rounded-full border border-white/30" />
      </div>

      {/* BOTTOM SHAPE */}
      <div className="absolute bottom-0 right-0 opacity-20">
        <div className="h-52 w-52 rounded-full border border-white/30" />
      </div>

      <div className="container-custom w-full">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* LEFT CONTENT */}
          <div className="flex flex-col justify-center gap-10 text-white lg:min-h-[500px]">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-white/80">
              Featured Post
            </span>

            <h1 className="heading-xl max-w-[600px] text-white">
              {t("heroTitle")}
            </h1>

           <p className="max-w-[520px] text-base leading-8 text-white/80">
              {t("heroDesc")}
            </p>

            <button className="self-start btn bg-white text-primary hover:bg-gray-100">
              {t("readMore")}
            </button>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">
            <div className="overflow-hidden rounded-[24px] shadow-2xl">
              <Image
                src="/images/h1.png"
                alt="Hero"
                width={300}
                height={300}
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}