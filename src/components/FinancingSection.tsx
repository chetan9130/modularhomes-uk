"use client";

import { useState } from "react";
import Link from "next/link";

export default function FinancingSection() {
  const [homePrice, setHomePrice] = useState<number>(150000);
  const [downPayment, setDownPayment] = useState<number>(25000);
  const [loanTermYears, setLoanTermYears] = useState<number>(25);
  const [rate, setRate] = useState<number>(5.2);

  // Amortization calculation
  const principal = Math.max(0, homePrice - downPayment);
  const monthlyRate = rate / 100 / 12;
  const totalMonths = loanTermYears * 12;

  const monthlyPayment = principal > 0 && monthlyRate > 0
    ? Math.round(
        (principal * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) /
          (Math.pow(1 + monthlyRate, totalMonths) - 1)
      )
    : 0;

  return (
    <section className="py-10 sm:py-16 bg-white border-y border-[#E5DFD3]" id="financing">
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center">
          {/* Left: Financing Information */}
          <div className="space-y-3.5 sm:space-y-4">
            <div>
              <h2 className="font-display text-2xl sm:text-4xl font-black tracking-[-0.02em] text-[#1B2420] m-0 leading-tight">
                Financing Your Modular Home
              </h2>
              <p className="text-xs sm:text-base text-[#5A655E] mt-1 sm:mt-1.5 mb-0">
                Flexible UK self-build and modular mortgage options to bring your project to life.
              </p>
            </div>

            <div className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm md:text-base text-[#3E4943] font-semibold py-1 sm:py-2">
              <div className="flex items-center gap-2">
                <span className="text-[#1C3D2E] font-black">✓</span>
                <span>Competitive UK self-build &amp; stage-payment rates</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#1C3D2E] font-black">✓</span>
                <span>BOPAS-recognised &amp; structural warranty compatible</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#1C3D2E] font-black">✓</span>
                <span>Fast agreement-in-principle guidance</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#1C3D2E] font-black">✓</span>
                <span>Trusted UK specialist modular mortgage brokers</span>
              </div>
            </div>

            <div className="pt-1 sm:pt-2">
              <Link
                href="/contact"
                className="btn-forest py-3 px-6 text-xs sm:text-sm font-bold rounded-lg"
              >
                Speak to a Financing Specialist →
              </Link>
            </div>
          </div>

          {/* Right: Interactive Mortgage Calculator Card */}
          <div className="card p-5 sm:p-7 bg-[#F7F4EE]/60 mt-2 sm:mt-0">
            <h3 className="font-display text-lg sm:text-xl font-black text-[#1B2420] mb-3 sm:mb-4">
              Estimate Your Monthly Payment
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
              {/* Home Price */}
              <div className="border border-[#D5CEC0] rounded-lg p-3 bg-white focus-within:border-[#1C3D2E] focus-within:ring-2 focus-within:ring-[#1C3D2E]/15 transition-all">
                <label className="block text-[11px] font-semibold text-[#5A655E] mb-0.5">
                  Home Price (£)
                </label>
                <div className="flex items-center gap-1 font-bold text-sm text-[#1B2420]">
                  <span>£</span>
                  <input
                    type="number"
                    value={homePrice}
                    step={5000}
                    onChange={(e) => setHomePrice(Number(e.target.value))}
                    className="w-full bg-transparent focus:outline-none"
                  />
                </div>
              </div>

              {/* Deposit */}
              <div className="border border-[#D5CEC0] rounded-lg p-3 bg-white focus-within:border-[#1C3D2E] focus-within:ring-2 focus-within:ring-[#1C3D2E]/15 transition-all">
                <label className="block text-[11px] font-semibold text-[#5A655E] mb-0.5">
                  Deposit (£)
                </label>
                <div className="flex items-center gap-1 font-bold text-sm text-[#1B2420]">
                  <span>£</span>
                  <input
                    type="number"
                    value={downPayment}
                    step={2500}
                    onChange={(e) => setDownPayment(Number(e.target.value))}
                    className="w-full bg-transparent focus:outline-none"
                  />
                </div>
              </div>

              {/* Mortgage Term */}
              <div className="border border-[#D5CEC0] rounded-lg p-3 bg-white focus-within:border-[#1C3D2E] focus-within:ring-2 focus-within:ring-[#1C3D2E]/15 transition-all">
                <label className="block text-[11px] font-semibold text-[#5A655E] mb-0.5">
                  Mortgage Term
                </label>
                <select
                  value={loanTermYears}
                  onChange={(e) => setLoanTermYears(Number(e.target.value))}
                  className="w-full bg-transparent font-bold text-sm text-[#1B2420] focus:outline-none cursor-pointer"
                >
                  <option value={30}>30 Years</option>
                  <option value={25}>25 Years</option>
                  <option value={20}>20 Years</option>
                  <option value={15}>15 Years</option>
                  <option value={10}>10 Years</option>
                </select>
              </div>

              {/* Interest Rate */}
              <div className="border border-[#D5CEC0] rounded-lg p-3 bg-white focus-within:border-[#1C3D2E] focus-within:ring-2 focus-within:ring-[#1C3D2E]/15 transition-all">
                <label className="block text-[11px] font-semibold text-[#5A655E] mb-0.5">
                  Interest Rate
                </label>
                <div className="flex items-center gap-1 font-bold text-sm text-[#1B2420]">
                  <input
                    type="number"
                    step={0.1}
                    value={rate}
                    onChange={(e) => setRate(Number(e.target.value))}
                    className="w-full bg-transparent focus:outline-none"
                  />
                  <span>%</span>
                </div>
              </div>
            </div>

            {/* Calculated Monthly Payment Output */}
            <div className="pt-3 border-t border-[#E5DFD3]">
              <div className="text-xs sm:text-sm text-[#5A655E] font-semibold">
                Estimated Monthly Payment
              </div>
              <div className="text-3xl sm:text-[35px] font-black text-[#1C3D2E] tracking-tight mt-1">
                £{new Intl.NumberFormat("en-GB").format(monthlyPayment)}
                <span className="text-sm font-semibold text-[#5A655E] ml-1.5 font-normal">
                  / month
                </span>
              </div>
              <div className="text-[11px] text-[#5A655E] mt-1">
                Based on £{new Intl.NumberFormat("en-GB").format(principal)} borrowed over {loanTermYears} years. Illustrative guide only.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
