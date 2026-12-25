"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, CheckCircle2, ArrowRight, ShieldCheck, Truck } from "lucide-react";

export default function NearMeSection() {
  const [zipCode, setZipCode] = useState("");
  const [searchResult, setSearchResult] = useState<string | null>(null);

  const handleZipSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (zipCode.trim()) {
      setSearchResult(`Active delivery routes available for postcode ${zipCode.toUpperCase()}! UK factory-certified installers on standby.`);
    }
  };

  const handleStateClick = (region: string) => {
    setSearchResult(`UK-wide delivery and full turnkey crane installation available across ${region}.`);
  };

  return (
    <section className="py-10 sm:py-16 bg-white border-y border-[#E5DFD3]">
      <div className="wrap">
        <div className="mb-5 sm:mb-8">
          <h2 className="font-display text-2xl sm:text-4xl font-black tracking-[-0.02em] text-[#1B2420] m-0">
            Find Homes Near You
          </h2>
          <p className="text-xs sm:text-base text-[#5A655E] mt-1 sm:mt-1.5 mb-0">
            We deliver modular and prefab homes across England, Scotland, and Wales.
          </p>
        </div>

        {/* 3-Column Layout: Postcode Search (1fr), Map Visual (1.2fr), Delivery Info (0.8fr) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr_0.8fr] gap-4 sm:gap-5">
          {/* Card 1: Search by Postcode */}
          <div className="card p-5 sm:p-7 flex flex-col justify-between bg-[#F7F4EE]/50">
            <div>
              <h3 className="font-display text-xl font-black text-[#1B2420] mb-3">
                Search by UK Postcode
              </h3>
              <form onSubmit={handleZipSearch} className="space-y-3">
                <div className="border border-[#D5CEC0] rounded-lg p-3 bg-white focus-within:border-[#1C3D2E] focus-within:ring-2 focus-within:ring-[#1C3D2E]/15 transition-all">
                  <input
                    type="text"
                    placeholder="Enter your UK postcode (e.g. GL54)"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    className="w-full bg-transparent font-bold text-sm text-[#1B2420] focus:outline-none placeholder:text-[#7A847E] placeholder:font-normal"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[#D4662A] hover:bg-[#B9541F] text-white w-full py-3 text-sm font-bold rounded-lg shadow-sm transition-all cursor-pointer"
                >
                  Check Delivery Area →
                </button>
              </form>

              {searchResult && (
                <div className="mt-3 p-3 bg-[#1C3D2E]/10 border border-[#1C3D2E]/25 text-[#1C3D2E] text-xs font-semibold rounded-lg animate-in fade-in">
                  ✓ {searchResult}
                </div>
              )}
            </div>

            <div className="mt-5 pt-4 border-t border-[#E5DFD3]">
              <p className="text-xs text-[#5A655E] leading-relaxed m-0">
                <span className="font-bold text-[#1B2420]">Popular regions: </span>
                {["Cotswolds", "Yorkshire", "Cornwall", "Surrey", "Devon", "Scottish Highlands", "Wales", "Lake District"].map((st, i, arr) => (
                  <span key={st}>
                    <button
                      type="button"
                      onClick={() => handleStateClick(st)}
                      className="hover:text-[#D4662A] hover:underline cursor-pointer font-medium"
                    >
                      {st}
                    </button>
                    {i < arr.length - 1 && " · "}
                  </span>
                ))}
              </p>
            </div>
          </div>

          {/* Card 2: Interactive Styled UK Delivery Map Graphic */}
          <div className="card overflow-hidden relative flex flex-col items-center justify-center min-h-[260px] bg-gradient-to-br from-[#1C3D2E] to-[#132A1F] border border-[#142E22] p-6 text-center text-white">
            <div className="w-full max-w-sm h-full flex flex-col items-center justify-center relative">
              <svg viewBox="0 0 600 350" className="w-full h-auto opacity-30">
                <path d="M 240,30 Q 290,20 330,60 Q 370,110 355,175 Q 395,220 375,285 Q 330,320 265,310 Q 210,325 180,275 Q 205,220 215,160 Q 195,100 240,30 Z" fill="#F7F4EE" stroke="#E5DFD3" strokeWidth="3" />
                <circle cx="290" cy="85" r="8" fill="#D4662A" className="animate-pulse" />
                <circle cx="310" cy="155" r="8" fill="#D4662A" className="animate-pulse" />
                <circle cx="265" cy="215" r="8" fill="#D4662A" className="animate-pulse" />
                <circle cx="335" cy="245" r="8" fill="#D4662A" className="animate-pulse" />
                <circle cx="225" cy="275" r="8" fill="#D4662A" className="animate-pulse" />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <div className="font-display text-3xl sm:text-4xl font-black text-white tracking-wide">
                  UK-WIDE
                </div>
                <div className="text-xs font-bold text-white mt-2 bg-[#D4662A] px-3.5 py-1.5 rounded-full shadow-sm">
                  Direct Factory Delivery Across Great Britain
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: UK Delivery & Setup */}
          <div className="card p-6 sm:p-7 flex flex-col justify-between bg-[#F7F4EE]/50">
            <div>
              <h3 className="font-display text-xl font-black text-[#1B2420] mb-3">
                UK Delivery &amp; Crane Setup
              </h3>
              <div className="space-y-2.5 text-sm text-[#3E4943] font-semibold">
                <div className="flex items-center gap-2">
                  <span className="text-[#1C3D2E] font-black text-base">✓</span>
                  <span>Delivered directly to your plot</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#1C3D2E] font-black text-base">✓</span>
                  <span>Certified crane &amp; installation team</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#1C3D2E] font-black text-base">✓</span>
                  <span>England, Scotland &amp; Wales coverage</span>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <Link
                href="/about"
                className="btn-forest w-full py-3 text-sm font-bold rounded-lg text-center justify-center"
              >
                Learn More →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
