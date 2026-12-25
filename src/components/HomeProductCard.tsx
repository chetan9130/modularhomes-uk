"use client";

import Link from "next/link";
import Image from "next/image";
import { BedDouble, Maximize2 } from "lucide-react";
import ShareButton from "@/components/ShareButton";
import { getProductUrl } from "@/utils/productUrls";

export interface ProductItem {
  id: string;
  slug?: string;
  name: string;
  badge?: string;
  image: string;
  bedrooms: number;
  bathrooms: number;
  sqft?: number;
  meta?: string;
  price: string | number;
  category?: string;
}

interface HomeProductCardProps {
  product: ProductItem;
}

export default function HomeProductCard({ product }: HomeProductCardProps) {
  const formattedPrice = typeof product.price === "number"
    ? `From ${new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 }).format(product.price)}`
    : product.price;

  const sqm = product.sqft ? Math.round(product.sqft * 0.0929) : undefined;

  const metaString = product.meta || (
    sqm
      ? `${product.bedrooms} bedrooms | ${sqm} m²`
      : `${product.bedrooms} bedrooms | ${product.bathrooms} bath`
  );

  const href = product.slug ? getProductUrl(product) : `/buildings`;
  const isShelter =
    product.category === "Bomb Shelters" ||
    Boolean(product.image && product.image.includes("/shelter-plans/")) ||
    product.name.toLowerCase().includes("bombshelter") ||
    product.name.toLowerCase().includes("bunker");

  return (
    <div className="rounded-xl overflow-hidden group hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between relative bg-white border border-[#E5DFD3] shadow-xs hover:shadow-lg">
      {/* Optional Badge */}
      {product.badge && (
        <span className="absolute top-3 left-3 z-10 bg-[#1C3D2E] text-white px-2.5 py-1 rounded-md text-[10.5px] font-bold shadow-sm tracking-tight">
          {product.badge}
        </span>
      )}

      {/* Product Image (Clickable) */}
      <Link
        href={href}
        className={`relative h-[175px] sm:h-[190px] w-full overflow-hidden block ${
          isShelter ? "bg-[#F7F4EE] p-2" : "bg-[#EFECE4]"
        }`}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
          className={
            isShelter
              ? "object-contain p-1 transition-transform duration-500 ease-out group-hover:scale-105"
              : "object-cover transition-transform duration-500 ease-out group-hover:scale-106"
          }
        />

        {/* Share Button Overlay */}
        <div className="absolute top-2.5 right-2.5 z-10" onClick={(e) => e.stopPropagation()}>
          <ShareButton
            variant="icon"
            item={{
              title: product.name,
              url: href,
              description: `${product.name} - ${metaString}. ${formattedPrice}`,
              image: product.image,
              category: product.badge || "Modular Home",
              price: formattedPrice,
            }}
            buttonTitle={`Share ${product.name}`}
          />
        </div>
      </Link>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <Link href={href} className="block">
            <h3 className="font-display text-[17px] sm:text-[18px] font-black text-[#1B2420] mb-1.5 group-hover:text-[#1C3D2E] transition-colors line-clamp-2 min-h-[46px] leading-snug">
              {product.name}
            </h3>
          </Link>
          <div className="font-sans text-[12.5px] text-[#5A655E] font-medium flex items-center gap-2 flex-wrap">
            {product.bedrooms > 0 ? (
              <>
                <span className="inline-flex items-center gap-1">
                  <BedDouble className="w-3.5 h-3.5 text-[#5A655E]" />
                  <span>{product.bedrooms} {product.bedrooms === 1 ? "bedroom" : "bedrooms"}</span>
                </span>
                {sqm && (
                  <>
                    <span className="text-[#D5CEC0]">|</span>
                    <span className="inline-flex items-center gap-1">
                      <Maximize2 className="w-3 h-3 text-[#5A655E]" />
                      <span>{sqm} m²</span>
                    </span>
                  </>
                )}
              </>
            ) : (
              <span>{metaString}</span>
            )}
          </div>
          <div className="font-sans text-[18px] sm:text-[19px] text-[#1B2420] font-black my-2.5">
            {formattedPrice}
          </div>
        </div>

        {/* Twin Action Buttons: Forest Green View Home + Terracotta Get Quote */}
        <div className="pt-1.5 grid grid-cols-2 gap-2 font-sans">
          <Link
            href={href}
            className="h-9 px-2 text-xs font-bold rounded-lg text-center justify-center bg-[#1C3D2E] hover:bg-[#142E22] text-white transition-all duration-200 flex items-center whitespace-nowrap"
          >
            <span>View Home</span>
          </Link>
          <Link
            href={`/quote?model=${encodeURIComponent(product.slug || product.id)}`}
            className="h-9 px-2 text-xs font-bold rounded-lg text-center justify-center bg-[#D4662A] hover:bg-[#B9541F] text-white transition-all duration-200 flex items-center whitespace-nowrap"
          >
            <span>Get Quote</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

