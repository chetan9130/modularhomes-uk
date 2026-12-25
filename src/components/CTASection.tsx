import Link from "next/link";

export default function CTASection() {
  return (
    <section
      className="relative overflow-hidden bg-[#1C3D2E] bg-cover bg-center py-12 sm:py-16 text-white"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(20, 40, 31, 0.88) 0%, rgba(28, 61, 46, 0.62) 55%, rgba(20, 40, 31, 0.72) 100%), url('/images/uk-cta-countryside.jpg')`,
      }}
    >
      <div className="wrap relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl xs:text-3xl sm:text-4xl lg:text-[42px] font-black text-white m-0 tracking-[-0.02em] leading-tight">
            Ready to build on your land?
          </h2>
          <p className="text-xs sm:text-base text-white/90 mt-2 mb-0 font-medium">
            Get expert advice and a tailored quote for your modular or prefab home.
          </p>
        </div>

        <div className="shrink-0">
          <Link
            href="#quote"
            className="bg-[#D4662A] hover:bg-[#B9541F] text-white py-3.5 px-7 text-sm sm:text-base font-bold rounded-lg w-full md:w-auto shadow-lg hover:shadow-xl transition-all inline-block text-center"
          >
            Request a Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
