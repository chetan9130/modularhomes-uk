import Link from "next/link";
import { Zap, AlertTriangle, ShieldCheck, Layers, ArrowRight } from "lucide-react";
import { BuildingModel } from "@/data/models";
import { isSipHome } from "@/utils/categoryMatching";
import { getCategoryFallbackImage } from "@/lib/publicData";
import { sortBySqftAvailability } from "@/utils/productSorting";
import HomeProductCard, { ProductItem } from "@/components/HomeProductCard";

interface SipHomesSectionProps {
  products?: BuildingModel[];
}

export default function SipHomesSection({ products = [] }: SipHomesSectionProps) {
  const sipKits = sortBySqftAvailability(
    products.filter((p) => isSipHome(p))
  ).slice(0, 5);

  if (sipKits.length === 0) return null;

  return (
    <section className="py-12 sm:py-16 bg-[#F7F4EE] border-b border-[#E5DFD3] font-sans">
      <div className="wrap">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E5DFD3] text-[#1C3D2E] text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-2">
              <Zap className="w-3.5 h-3.5 text-[#D4662A]" />
              <span>High-Performance SIP Envelopes</span>
              <span className="text-[#D5CEC0]">•</span>
              <span className="text-[#1B2420]">EPC A-Rated Potential</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-black tracking-[-0.02em] text-[#1B2420] m-0">
              SIP Homes &amp; Panelised Kits
            </h2>
            <p className="text-sm sm:text-base text-[#5A655E] mt-1.5 mb-0 font-medium max-w-2xl">
              Engineered Structural Insulated Panel homes built for exceptional UK thermal performance, airtight envelope integrity, and rapid on-site assembly.
            </p>
          </div>

          <Link
            href="/sip-homes"
            className="text-[#1C3D2E] hover:text-[#D4662A] font-extrabold text-sm sm:text-base hover:underline whitespace-nowrap self-start sm:self-auto flex items-center gap-1 group transition-colors"
          >
            <span>Explore All SIP Homes</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Feature Highlights Ribbon */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-4 bg-white border border-[#E5DFD3] rounded-xl mb-6 text-xs">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#D4662A] shrink-0" />
            <span className="font-bold text-[#1B2420]">Ultra-Low U-Value Core</span>
          </div>
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#1C3D2E] shrink-0" />
            <span className="font-bold text-[#1B2420]">Airtight Spline System</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#1C3D2E] shrink-0" />
            <span className="font-bold text-[#1B2420]">Weather-Tight in Days</span>
          </div>
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[#D4662A] shrink-0" />
            <span className="font-bold text-[#1B2420]">Self-Build &amp; Assisted Options</span>
          </div>
        </div>

        {/* 5-Column Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-4.5">
          {sipKits.map((kit, idx) => {
            const rawImg = kit.primaryImage || kit.image;
            const fallbackImg = getCategoryFallbackImage(kit.category || kit.series, kit.name, kit.slug);
            const imageSrc = (!rawImg || rawImg.includes("newmodularlogo")) ? fallbackImg : rawImg;

            const metaParts: string[] = [];
            if (kit.bedrooms && kit.bedrooms > 0) metaParts.push(`${kit.bedrooms} Bed`);
            if (kit.bathrooms && kit.bathrooms > 0) metaParts.push(`${kit.bathrooms} Bath`);
            if (kit.sqft && kit.sqft > 0) metaParts.push(`${kit.sqft.toLocaleString()} Sq Ft`);
            const meta = metaParts.length > 0 ? metaParts.join(" | ") : "High-R SIP Envelope";

            const productItem: ProductItem = {
              id: kit.id || kit.slug || `sip-${idx}`,
              slug: kit.slug,
              name: kit.name,
              badge: "SIP Envelope",
              image: imageSrc,
              bedrooms: kit.bedrooms || 0,
              bathrooms: kit.bathrooms || 0,
              sqft: kit.sqft || 0,
              meta,
              price: kit.startingPrice && kit.startingPrice > 0 ? kit.startingPrice : "Custom Quote",
              category: kit.category || "SIP Homes",
            };

            return <HomeProductCard key={productItem.id} product={productItem} />;
          })}
        </div>
      </div>
    </section>
  );
}

