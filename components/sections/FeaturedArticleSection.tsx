import Image from "next/image";

export default function FeaturedArticleSection() {
  return (
    <section className="bg-[#f5f5f5] py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* WRAPPER */}
        <div className="relative flex justify-center pb-[140px]">

          {/* IMAGE */}
          <div className="w-full overflow-hidden rounded-[30px]">
            <Image
              src="/images/vr.png"
              alt="VR"
              width={1400}
              height={700}
              className="w-full h-[600px] object-cover"
              priority
            />
          </div>

          {/* CARD */}
          <div
            className="
              absolute
              bottom-0
              bg-white
              rounded-[28px]
              shadow-[0_20px_60px_rgba(0,0,0,0.12)]
              p-10
              w-[720px]
              z-10
              translate-y-1/2
            "
          >
            <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.15em] text-gray-400 font-semibold mb-5">
              <span className="text-black">Development</span>
              <span>16 March 2023</span>
            </div>

            <h2 className="text-5xl leading-[1.1] font-bold text-black mb-6">
              How to make a Game look more attractive with New VR & AI
              Technology
            </h2>

            <p className="text-gray-500 leading-7 mb-8">
              Google has been investing in AI for many years and bringing its
              benefits to individuals, businesses and communities.
            </p>

            <button className="border border-purple-500 text-purple-600 px-7 py-3 rounded-xl hover:bg-purple-600 hover:text-white transition">
              Read More
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}