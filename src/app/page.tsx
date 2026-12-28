import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, Play, Truck, BadgePoundSterling, Wrench, Star } from "lucide-react";
import HomeSearchBox from "@/components/HomeSearchBox";
import CategoryGrid from "@/components/CategoryGrid";
import HomeProductCard, { ProductItem } from "@/components/HomeProductCard";
import HomeModelsShowcase from "@/components/HomeModelsShowcase";
import BudgetHouseKitsSection from "@/components/BudgetHouseKitsSection";
import SipHomesSection from "@/components/SipHomesSection";
import SteelHouseKitsSection from "@/components/SteelHouseKitsSection";
import BudgetSection from "@/components/BudgetSection";
import NearMeSection from "@/components/NearMeSection";
import CustomizeAndPlansSection from "@/components/CustomizeAndPlansSection";
import QuoteAndStepsSection from "@/components/QuoteAndStepsSection";
import FinancingSection from "@/components/FinancingSection";
import HomeVideosSection from "@/components/HomeVideosSection";
import HomeTestimonialsSection from "@/components/HomeTestimonialsSection";
import HomeArticlesSection from "@/components/HomeArticlesSection";
import CTASection from "@/components/CTASection";
import { getPublicProducts, getPublicReviews, getPublicSettings, getPublicCollections, getHomeTypeCategories, getPublicBlogs, getCategoryFallbackImage, toCatalogProducts, computeBudgetTiers } from "@/lib/publicData";
import { matchProductCategory } from "@/utils/categoryMatching";
import { getPublicPageBySlug } from "@/lib/pageDataServer";
import { getPublishedVideos, getTotalVideoCount, getHomepageVideos } from "@/lib/videoStore";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPublicPageBySlug("home");
  const sanitizeBrand = (val?: string | null) =>
    (val || "")
      .replace(/ModularHome\.com/gi, "ModularHomes.co.uk")
      .replace(/\bModularHome\b/gi, "ModularHomes.co.uk")
      .trim();

  if (page) {
    const rawTitle = sanitizeBrand(page.seoTitle);
    const title = rawTitle || "ModularHomes.co.uk | Modern Modular & Prefab Homes Across the UK";
    const description =
      sanitizeBrand(page.metaDescription || page.subtitle) ||
      "Explore modular homes, prefab house kits, barn homes, cabins, granny annexes and turnkey builds across the UK.";
    const ogImage =
      page.ogImage && !page.ogImage.includes("newmodularlogo")
        ? page.ogImage
        : "/images/uk-hero-modular-home.jpg";
    return {
      title,
      description,
      openGraph: {
        title: sanitizeBrand(page.ogTitle) || title,
        description: sanitizeBrand(page.ogDescription) || description,
        siteName: "ModularHomes.co.uk",
        images: [{ url: ogImage }],
      },
      alternates: { canonical: "https://modularhomes.co.uk" },
    };
  }

  return {
    title: "ModularHomes.co.uk | Your Land. Your Home. Built Smarter.",
    description: "Explore modular homes, prefab house kits, barn homes, cabins, granny annexes and turnkey builds across the UK.",
  };
}

export default async function HomePage() {
  const [products, reviews, settings, collections, homeCategories, blogs, homePage, videos, totalVideosCount] = await Promise.all([
    getPublicProducts(),
    getPublicReviews(),
    getPublicSettings(),
    getPublicCollections(),
    getHomeTypeCategories(),
    getPublicBlogs(),
    getPublicPageBySlug("home"),
    getHomepageVideos(5),
    getTotalVideoCount(),
  ]);

  // Exclude bomb shelters from residential homepage showcase sections
  // (Homes Available Right Now, Find a Home in Your Budget, Trending Homes)
  const homeProducts = (products || []).filter((p) => !matchProductCategory(p, "bomb-shelters"));

  // Deduplicate products by root model name so the showcase displays distinct architectural models
  const seenModels = new Set<string>();
  const distinctProducts = homeProducts.filter((p) => {
    const rootName = p.name
      .replace(/\s*-\s*\([A-Z\s]+\s*PRICING\)/i, "")
      .replace(/\s*-\s*[A-Za-z\s]+Pricing.*/i, "")
      .replace(/\s*\(Shipping.*/i, "")
      .trim();
    if (seenModels.has(rootName)) return false;
    seenModels.add(rootName);
    return true;
  });

  // Map dynamic products from database to ProductItem format (10 Homes Available Right Now: 2 rows of 5)
  const availableHomes: ProductItem[] = distinctProducts.slice(0, 10).map((p, idx) => {
    const cleanName = p.name
      .replace(/\s*-\s*\([A-Z\s]+\s*PRICING\)/i, "")
      .replace(/\s*-\s*[A-Za-z\s]+Pricing.*/i, "")
      .replace(/\s*\(Shipping.*/i, "")
      .trim();

    return {
      id: p.id || String(idx),
      slug: p.slug,
      name: cleanName,
      badge:
        idx === 0
          ? "Best Seller"
          : idx === 1
          ? "Quick Ship"
          : idx === 2
          ? "Popular"
          : idx === 5
          ? "Featured"
          : idx === 7
          ? "New Arrival"
          : idx === 9
          ? "Customer Favorite"
          : undefined,
      image: ((!p.primaryImage && !p.image) || (p.primaryImage || p.image || "").includes("newmodularlogo")
        ? getCategoryFallbackImage(p.category || p.series, p.name, p.slug)
        : (p.primaryImage || p.image)) || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      bedrooms: p.bedrooms || 3,
      bathrooms: p.bathrooms || 2,
      sqft: p.sqft || 1600,
      price: p.startingPrice || 189000,
    };
  });

  const trendingHomes: ProductItem[] = distinctProducts.slice(10, 20).map((p, idx) => {
    const cleanName = p.name
      .replace(/\s*-\s*\([A-Z\s]+\s*PRICING\)/i, "")
      .replace(/\s*-\s*[A-Za-z\s]+Pricing.*/i, "")
      .replace(/\s*\(Shipping.*/i, "")
      .trim();

    return {
      id: p.id || String(idx),
      slug: p.slug,
      name: cleanName,
      badge: idx === 0 ? "Trending" : idx === 3 ? "Staff Pick" : undefined,
      image: ((!p.primaryImage && !p.image) || (p.primaryImage || p.image || "").includes("newmodularlogo")
        ? getCategoryFallbackImage(p.category || p.series, p.name, p.slug)
        : (p.primaryImage || p.image)) || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      bedrooms: p.bedrooms || 3,
      bathrooms: p.bathrooms || 2,
      sqft: p.sqft || 1800,
      price: p.startingPrice || 195000,
    };
  });

  const heroHeading = homePage?.title || settings?.defaultSeoTitle || "Precision-Engineered Modular Homes";
  const heroTagline = homePage?.subtitle || "DIRECT FACTORY BUILDER • 2026 ARCHITECTURAL MODELS";
  const heroDesc = homePage?.content || "Explore precision commercial-grade steel modular residences, downloadable blueprint kits, and turnkey prefab homes designed for superior energy efficiency and fast nationwide delivery.";
  const heroBgImage = "/images/uk-hero-modular-home.jpg";
  const featuredHeroModel = availableHomes[0] || null;
  const budgetTiers = computeBudgetTiers(homeProducts);
  const leanDistinctProducts = toCatalogProducts(distinctProducts);
  const featuredBlogs = blogs.slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen bg-[#F7F4EE]">
      {/* 1. COMPACT FULL-BLEED SHOP-FIRST HERO BANNER */}
      <section
        className="text-white relative overflow-hidden bg-[#10231A] bg-cover bg-center pt-7 pb-14 sm:pt-9 sm:pb-16 lg:pt-10 lg:pb-16"
        style={{
          backgroundImage: `linear-gradient(95deg, rgba(16,35,26,0.92) 0%, rgba(16,35,26,0.75) 44%, rgba(16,35,26,0.18) 100%), url('${heroBgImage}')`,
        }}
      >
        <div className="wrap w-full relative z-10">
          <div className="max-w-xl text-left">
            {/* Compact Eyebrow */}
            <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.18em] text-[#E67A3E] mb-1.5">
              MODERN. DURABLE. FACTORY-BUILT.
            </p>

            {/* Tight 2-Line Headline */}
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[48px] font-black tracking-[-1.2px] text-white leading-[1.06] mb-2.5 drop-shadow-sm">
              Find Your Perfect
              <span className="block text-[#E67A3E]">Modular Home</span>
            </h1>

            {/* Short Subheading */}
            <p className="text-xs sm:text-sm md:text-[15px] text-[#F7F4EE]/90 leading-snug max-w-md mb-4 sm:mb-5 font-medium">
              Browse turnkey modular homes, barn homes, cabins, annexes, and custom house kits delivered across the UK.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-4 sm:mb-5">
              <Link
                href="/buildings"
                className="inline-flex items-center justify-center gap-2 bg-[#D4662A] hover:bg-[#B9541F] text-white py-2.5 px-5 text-xs sm:text-sm font-black rounded-lg shadow-md transition-all duration-200 group"
              >
                <span>Browse Modular Homes</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform stroke-[2.5]" />
              </Link>

              <Link
                href="/videos"
                className="inline-flex items-center justify-center gap-2 bg-[#10231A]/70 hover:bg-white/15 backdrop-blur-xs border border-white/35 text-white py-2.5 px-4 text-xs sm:text-sm font-bold rounded-lg transition-all duration-200"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Watch Video Tours</span>
              </Link>
            </div>

            {/* Inline 4-Item Trust Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 text-[11px] sm:text-xs text-[#F7F4EE]/90 font-semibold max-w-xl">
              <div className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#E67A3E] shrink-0" />
                <span className="leading-tight">UK-Wide Delivery</span>
              </div>
              <div className="flex items-center gap-1.5">
                <BadgePoundSterling className="w-4 h-4 text-[#E67A3E] shrink-0" />
                <span className="leading-tight">Budget-Friendly Options</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Wrench className="w-4 h-4 text-[#E67A3E] shrink-0" />
                <span className="leading-tight">Turnkey + DIY Choices</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-[#E67A3E] shrink-0" />
                <span className="leading-tight">Hundreds of Models</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FLOATING COMPACT SEARCH & FILTER BAR */}
      <HomeSearchBox categories={homeCategories} totalModelsCount={homeProducts?.length} />

      {/* 3. EXPLORE MODULAR HOME STYLES (Immediately visible above the fold) */}
      <CategoryGrid categories={homeCategories} collections={collections} />

      {/* 5. HOMES AVAILABLE RIGHT NOW (Interactive Category-Filtered Home Models Showcase) */}
      <HomeModelsShowcase allProducts={leanDistinctProducts} initialHomes={availableHomes} />

      {/* 6. BUDGET HOUSE KITS (Amish Built Cabins budget collection - Installation Excluded) */}
      <BudgetHouseKitsSection products={products} />

      {/* 7. SIP HOMES (High-Performance Structural Insulated Panels - Installation Excluded) */}
      <SipHomesSection products={products} />

      {/* 8. STEEL HOUSE KITS (Amish Built Cabins steel kits page - Professional Installation Included) */}
      <SteelHouseKitsSection products={products} />

      {/* 8. FIND A HOME IN YOUR BUDGET (4 Budget Cards) */}
      <BudgetSection tiers={budgetTiers} />

      {/* 9. FIND HOMES NEAR YOU (ZIP Search + USA Map + Nationwide Delivery) */}
      <NearMeSection />

      {/* 8. TRENDING HOMES (5-Column Product Grid) */}
      <section className="py-12 sm:py-16 bg-[#F7F4EE]">
        <div className="wrap">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
            <div>
              <h2 className="font-display text-2xl sm:text-4xl font-black tracking-[-0.02em] text-[#1B2420] m-0">
                Trending Homes
              </h2>
              <p className="text-sm sm:text-base text-[#5A655E] mt-1.5 mb-0">
                Popular modular homes UK buyers are exploring right now.
              </p>
            </div>
            <Link
              href="/buildings"
              className="text-[#1C3D2E] hover:text-[#D4662A] font-extrabold text-sm sm:text-base hover:underline whitespace-nowrap self-start sm:self-auto transition-colors"
            >
              View Trending Homes →
            </Link>
          </div>

          {/* 5-Column Trending Grid */}
          {trendingHomes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
              {trendingHomes.map((home) => (
                <HomeProductCard key={home.id} product={home} />
              ))}
            </div>
          ) : (
            <div className="text-center py-10 px-4 bg-white rounded-xl border border-[#E5DFD3] text-[#5A655E]">
              <p className="text-sm font-semibold text-[#1B2420]">No trending models available at this moment.</p>
              <p className="text-xs mt-1">Explore our custom blueprint and modular options.</p>
            </div>
          )}
        </div>
      </section>

      {/* 9. CUSTOMIZE YOUR DREAM HOME & FLOOR PLANS (Split Section) */}
      <CustomizeAndPlansSection />

      {/* 10. GET YOUR CUSTOM QUOTE & HOW IT WORKS (Split Section, #quote) */}
      <QuoteAndStepsSection />

      {/* 11. FINANCING & MORTGAGE CALCULATOR */}
      <FinancingSection />

      {/* 12. WATCH OUR HOME TOURS (Asymmetric 5-Video Showcase) */}
      <HomeVideosSection videos={videos} totalCount={totalVideosCount} />

      {/* 13. WHAT OUR CUSTOMERS SAY (Live Testimonials) */}
      <HomeTestimonialsSection initialReviews={reviews} />

      {/* 14. LATEST NEWS & RESOURCES (Articles) */}
      <HomeArticlesSection articles={featuredBlogs} />

      {/* 15. READY TO BUILD YOUR DREAM HOME? (CTA Banner) */}
      <CTASection />
    </div>
  );
}
