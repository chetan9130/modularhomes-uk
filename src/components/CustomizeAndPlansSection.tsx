import Link from "next/link";
import Image from "next/image";
import { INITIAL_FLOOR_PLANS } from "@/data/floorPlans";

export default function CustomizeAndPlansSection() {
  const featuredSlugs = [
    "horizon-vista-villa-1800",
    "haven-barndominium-2400",
    "alpine-sanctuary-900",
  ];
  const plans = featuredSlugs.flatMap((slug) => {
    const plan = INITIAL_FLOOR_PLANS.find(
      (plan) => plan.slug === slug && plan.status === "PUBLISHED",
    );
    return plan ? [plan] : [];
  });

  return (
    <section className="py-10 sm:py-16 bg-white border-y border-[#E5DFD3]">
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          {/* Left: Architectural Floor Plan Blueprint Visual (Exact Reference Aesthetic) */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#F7F4EE] border border-[#E5DFD3] shadow-sm">
              <Image
                src="/images/uk-floorplan-blueprint.jpg"
                alt="Architectural 2D modular home floor plan blueprint"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right: Find Your Perfect House Plan & Downloadable Plans */}
          <div className="lg:col-span-7 flex flex-col justify-between lg:pl-4 lg:border-l lg:border-[#E5DFD3]">
            <div className="mb-5">
              <h2 className="font-display text-2xl sm:text-4xl font-black tracking-[-0.02em] text-[#1B2420] m-0">
                Find your perfect house plan
              </h2>
              <p className="text-xs sm:text-base text-[#5A655E] mt-1.5 mb-0 max-w-xl">
                Browse our range of downloadable house plans for modular and prefab homes, from compact builds to family homes.
              </p>
            </div>

            <div className="grid grid-cols-1 xs:grid-cols-3 sm:grid-cols-3 gap-3 sm:gap-4 mb-6">
              {plans.map((p) => {
                const sqm = Math.round(p.squareFeet * 0.0929);
                return (
                  <Link
                    key={p.id}
                    href={`/floor-plans/${p.slug}`}
                    className="rounded-xl p-3.5 border border-[#E5DFD3] bg-[#F7F4EE]/55 hover:bg-white hover:border-[#1C3D2E] hover:shadow-md transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="block h-[96px] sm:h-[108px] rounded-lg border border-[#E5DFD3] bg-white mb-3 relative overflow-hidden">
                        <Image
                          src={p.previewImage}
                          alt={p.title}
                          fill
                          sizes="(max-width: 480px) 100vw, (max-width: 1024px) 30vw, 15vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <h3 className="font-sans text-sm font-black text-[#1B2420] group-hover:text-[#1C3D2E] m-0 line-clamp-1">
                        {p.title}
                      </h3>
                      <p className="text-[11.5px] text-[#5A655E] mt-0.5 mb-1.5 font-medium">
                        {p.bedrooms} bedrooms &nbsp;|&nbsp; {sqm} m²
                      </p>
                      <div className="text-sm font-black text-[#1B2420]">
                        From £{p.price || 495}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/floor-plans"
                className="inline-flex items-center justify-center bg-[#D4662A] hover:bg-[#B9541F] text-white py-3 px-6 text-xs sm:text-sm font-bold rounded-lg shadow-sm transition-all"
              >
                Browse downloadable plans
              </Link>
              <Link
                href="#quote"
                className="inline-flex items-center justify-center bg-[#1C3D2E] hover:bg-[#142E22] text-white py-3 px-5 text-xs sm:text-sm font-bold rounded-lg transition-all"
              >
                Customize a Plan →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
