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
    <section className="pt-4 pb-10 sm:pt-6 sm:pb-12 bg-[#F7F4EE]">
      <div className="wrap">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5 sm:mb-6">
          <h2 className="font-display text-2xl sm:text-4xl font-black tracking-[-0.02em] text-[#1B2420] m-0">
            Shop by home type
          </h2>
          <Link
            href="/buildings"
            className="font-sans text-[#1C3D2E] hover:text-[#D4662A] font-bold text-xs sm:text-sm hover:underline whitespace-nowrap flex items-center gap-1 group transition-colors"
          >
            <span>All home categories ({displayItems.length})</span>
            <span className="group-hover:translate-x-0.5 transition-transform">→</span>
          </Link>
        </div>

        {/* Category Cards Grid with Signature Forest Green Bottom Label Bar */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 font-sans">
          {displayItems.map((cat) => (
            <Link
              key={cat.id}
              href={cat.href}
              className="group rounded-xl bg-white border border-[#E5DFD3] overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 active:scale-[0.98] transition-all duration-300 block"
            >
              <div className="relative h-[125px] xs:h-[140px] sm:h-[160px] w-full overflow-hidden bg-[#EFECE4]">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />
                {typeof cat.productCount === "number" && cat.productCount > 0 && (
                  <span className="absolute top-2.5 right-2.5 font-sans text-[10px] font-bold text-white bg-[#1C3D2E]/85 backdrop-blur-xs px-2 py-0.5 rounded-full">
                    {cat.productCount}
                  </span>
                )}
              </div>
              <div className="py-2.5 px-3 bg-[#1C3D2E] group-hover:bg-[#142E22] transition-colors flex items-center justify-center text-center">
                <h3 className="font-sans text-xs sm:text-[13.5px] font-bold text-white m-0 truncate tracking-tight">
                  {cat.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

