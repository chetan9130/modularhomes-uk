import Link from "next/link";
import Image from "next/image";
import { PublicCollection, HomeTypeCategoryItem, getCategoryFallbackImage } from "@/lib/publicData";

export interface CategoryItem {
  id: string;
  name: string;
  image: string;
  href: string;
  productCount?: number;
  tagline?: string;
}

interface CategoryGridProps {
  categories?: (HomeTypeCategoryItem | CategoryItem)[];
  collections?: PublicCollection[];
}

export default function CategoryGrid({ categories, collections }: CategoryGridProps) {
  let displayItems: CategoryItem[] = [];

  if (categories && categories.length > 0) {
    displayItems = categories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      image: cat.image,
      href: cat.href,
      productCount: cat.productCount,
      tagline: cat.tagline,
    }));
  } else if (collections && collections.length > 0) {
    // Sort collections by relevance: prioritize primary home categories, then by product count
    const sortedCollections = collections.slice().sort((a, b) => {
      const aIsPrimary = /modular|prefab|cabin|barndo|kit|turnkey|affordable|log home|adu|tiny|house plans/i.test(a.name);
      const bIsPrimary = /modular|prefab|cabin|barndo|kit|turnkey|affordable|log home|adu|tiny|house plans/i.test(b.name);
      if (aIsPrimary && !bIsPrimary) return -1;
      if (!aIsPrimary && bIsPrimary) return 1;
      return (b.productCount || 0) - (a.productCount || 0);
    });

    displayItems = sortedCollections.slice(0, 10).map((col) => {
      let img = col.image || col.bannerImage;
      if (!img || img.includes("placeholder") || img.includes("newmodularlogo") || img.includes("finallogo") || img.includes("unsplash.com")) {
        img = getCategoryFallbackImage(col.name, col.name, col.slug);
      }

      return {
        id: col.id,
        name: col.name,
        image: img,
        href: `/${(col.slug || col.name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")}`,
        productCount: col.productCount,
      };
    });
  }

  if (displayItems.length === 0) {
    return null;
  }

  return (
    <section className="pt-4 pb-10 sm:pt-5 sm:pb-12 bg-white">
      <div className="wrap">
        <div className="relative flex flex-col sm:flex-row items-center justify-center gap-2 mb-5 sm:mb-6 font-sans">
          <div className="flex items-center justify-center gap-3 w-full">
            <span className="hidden md:block h-px w-16 lg:w-24 bg-[#e7e9ee]" />
            <h2 className="font-sans text-xl sm:text-3xl font-black tracking-[-0.8px] text-[#101114] m-0 text-center">
              Explore <span className="italic text-[#d97706]">Modular Home Styles</span>
            </h2>
            <span className="hidden md:block h-px w-16 lg:w-24 bg-[#e7e9ee]" />
          </div>
          <Link
            href="/buildings"
            className="sm:absolute sm:right-0 font-sans text-[#4b5563] hover:text-[#d97706] font-bold text-xs hover:underline whitespace-nowrap flex items-center gap-1 group"
          >
            <span>All home categories ({displayItems.length})</span>
            <span className="group-hover:translate-x-0.5 transition-transform">→</span>
          </Link>
        </div>

        {/* 10 Canonical Category Cards 5-Column Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 font-sans">
          {displayItems.map((cat) => (
            <Link
              key={cat.id}
              href={cat.href}
              className="group rounded-2xl bg-white border border-gray-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1.5 active:scale-[0.98] transition-all duration-300 block"
            >
              <div className="relative h-[120px] xs:h-[135px] sm:h-[155px] w-full overflow-hidden bg-gray-100">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
              <div className="p-3 sm:p-3.5 bg-white flex items-center justify-between gap-2 border-t border-gray-100">
                <h3 className="font-sans text-xs sm:text-[13.5px] font-bold text-[#101114] group-hover:text-[#b45309] transition-colors m-0 truncate tracking-tight">
                  {cat.name}
                </h3>
                {typeof cat.productCount === "number" && cat.productCount > 0 && (
                  <span className="font-sans text-[10px] sm:text-[11px] font-bold text-[#6b7280] bg-gray-100 group-hover:bg-[#fcb907]/20 group-hover:text-[#926002] px-2 py-0.5 rounded-full shrink-0 transition-colors">
                    ({cat.productCount})
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

