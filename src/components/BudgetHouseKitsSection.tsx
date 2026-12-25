import Link from "next/link";
import { ArrowRight, Hammer, AlertTriangle, ShieldCheck, Layers, PackageCheck } from "lucide-react";
import { BuildingModel } from "@/data/models";
import { isBudgetHouseKit } from "@/utils/categoryMatching";
import { getCategoryFallbackImage } from "@/lib/publicData";
import { sortBySqftAvailability } from "@/utils/productSorting";
import HomeProductCard, { ProductItem } from "@/components/HomeProductCard";

interface BudgetHouseKitsSectionProps {
  products?: BuildingModel[];
}

export default function BudgetHouseKitsSection({ products = [] }: BudgetHouseKitsSectionProps) {
  const budgetKits = sortBySqftAvailability(
    products.filter((p) => isBudgetHouseKit(p))
  ).slice(0, 5);

  if (budgetKits.length === 0) return null;

  return (
    <section className="py-12 sm:py-16 bg-white border-b border-[#E5DFD3] font-sans">
      <div className="wrap">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F4EE] border border-[#E5DFD3] text-[#1C3D2E] text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-2">
              <Hammer className="w-3.5 h-3.5 text-[#D4662A]" />
              <span>Self-Build Timber Collection</span>
              <span className="text-[#D5CEC0]">•</span>
              <span className="text-[#1B2420]">Supply-Only Kit</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-black tracking-[-0.02em] text-[#1B2420] m-0">
              Budget House Kits
            </h2>
            <p className="text-sm sm:text-base text-[#5A655E] mt-1.5 mb-0 font-medium max-w-2xl">
              High-value pre-cut timber-frame building kits designed for UK self-builders and local contractors. Engineered for concrete slabs with stamped architectural drawings.
            </p>
          </div>

          <Link
            href="/budget-house-kits"
            className="text-[#1C3D2E] hover:text-[#D4662A] font-extrabold text-sm sm:text-base hover:underline whitespace-nowrap self-start sm:self-auto flex items-center gap-1 group transition-colors"
          >
            <span>Explore All Budget Kits</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Feature Highlights Ribbon */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-4 bg-[#F7F4EE] border border-[#E5DFD3] rounded-xl mb-6 text-xs">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[#D4662A] shrink-0" />
            <span className="font-bold text-[#1B2420]">Self-Build / Local Builder</span>
          </div>
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#1C3D2E] shrink-0" />
            <span className="font-bold text-[#1B2420]">Structural Timber Framing</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#1C3D2E] shrink-0" />
            <span className="font-bold text-[#1B2420]">Standing-Seam Metal Roof</span>
          </div>
          <div className="flex items-center gap-2">
            <PackageCheck className="w-4 h-4 text-[#1C3D2E] shrink-0" />
            <span className="font-bold text-[#1B2420]">Full Architectural Drawings</span>
          </div>
        </div>

        {/* 5-Column Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-4.5">
          {budgetKits.map((kit, idx) => {
            const rawImg = kit.primaryImage || kit.image;
            const fallbackImg = getCategoryFallbackImage(kit.category || kit.series, kit.name, kit.slug);
            const imageSrc = (!rawImg || rawImg.includes("newmodularlogo")) ? fallbackImg : rawImg;

            const metaParts: string[] = [];
            if (kit.bedrooms && kit.bedrooms > 0) metaParts.push(`${kit.bedrooms} Bed`);
            if (kit.bathrooms && kit.bathrooms > 0) metaParts.push(`${kit.bathrooms} Bath`);
            if (kit.sqft && kit.sqft > 0) metaParts.push(`${kit.sqft.toLocaleString()} Sq Ft`);
            const meta = metaParts.length > 0 ? metaParts.join(" | ") : "Open Layout";

            const productItem: ProductItem = {
              id: kit.id || kit.slug || `budget-${idx}`,
              slug: kit.slug,
              name: kit.name,
              badge: "Install Excluded",
              image: imageSrc,
              bedrooms: kit.bedrooms || 0,
              bathrooms: kit.bathrooms || 0,
              sqft: kit.sqft || 0,
              meta,
              price: kit.startingPrice && kit.startingPrice > 0 ? kit.startingPrice : "Custom Quote",
              category: kit.category || "Budget House Kits",
            };

            return <HomeProductCard key={productItem.id} product={productItem} />;
          })}
        </div>
      </div>
    </section>
  );
}

