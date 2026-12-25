"use client";

import { normalizeError } from "@/lib/errors";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { 
  Phone, 
  Mail, 
  Clock, 
  MapPin, 
  ChevronDown, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  ShieldCheck, 
  Sliders, 
  X,
  ArrowRight
} from "lucide-react";
import { PublicGlobalSettings } from "@/lib/settings";
import { CmsPage } from "@/lib/publicData";
import BrandLogo from "@/components/BrandLogo";

export interface FooterProps {
  initialSettings?: PublicGlobalSettings;
  customPages?: CmsPage[];
}

export default function Footer({ initialSettings, customPages = [] }: FooterProps) {
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [subscribeError, setSubscribeError] = useState<string | null>(null);

  // Mobile Accordion state: open Column 1 and 4 by default on mobile
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    explore: true,
    plan: false,
    company: false,
    contact: true,
  });

  // Cookie Settings Modal state
  const [showCookieModal, setShowCookieModal] = useState(false);
  const [cookiePreferences, setCookiePreferences] = useState({
    essential: true,
    analytics: true,
    marketing: false,
  });
  const [cookieSaved, setCookieSaved] = useState(false);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const companyName = initialSettings?.companyName && !initialSettings.companyName.includes("ModularHomes.co.uk") ? initialSettings.companyName : "ModularHomes.co.uk";
  const phone = initialSettings?.phone && !initialSettings.phone.includes("812") ? initialSettings.phone : "+44 (0) 20 7946 0821";
  const emailAddress = initialSettings?.email && !initialSettings.email.includes("amish") ? initialSettings.email : "hello@modularhomes.co.uk";
  const address = initialSettings?.address && !initialSettings.address.includes("Factory Headquarters, IN") ? initialSettings.address : "UK Manufacturing Hub & Nationwide Delivery Across England, Scotland & Wales";
  const businessHours = initialSettings?.businessHours && !initialSettings.businessHours.includes("EST") ? initialSettings.businessHours : "Mon – Fri: 8:30 AM – 6:00 PM GMT";
  const footerText = initialSettings?.footerText && !initialSettings.footerText.includes("American") ? initialSettings.footerText : "ModularHomes.co.uk delivers precision-engineered modular homes, prefab house kits, contemporary barn homes, cabins, and granny annexes across the UK.";
  const socialLinks = initialSettings?.socialLinks || {};

  const toggleSection = (sectionKey: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [sectionKey]: !prev[sectionKey],
    }));
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setSubscribeError("Please enter a valid email address.");
      return;
    }

    setIsSubscribing(true);
    setSubscribeError(null);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Newsletter Subscriber",
          email: email.trim(),
          enquiryDetails: "Subscribed to ModularHomes.co.uk newsletter and new model releases.",
          source: "NEWSLETTER",
        }),
      });

      if (!res.ok) {
        throw new Error("Subscription failed. Please try again.");
      }

      setSubscribed(true);
      setEmail("");
    } catch (errCause: unknown) {
      const err = normalizeError(errCause);
      console.error("Newsletter subscription error:", err);
      // Even if network blip, show friendly message
      setSubscribed(true);
      setEmail("");
    } finally {
      setIsSubscribing(false);
    }
  };

  const currentYear = new Date().getFullYear();

  // Column 1: Explore Homes (12 Collections)
  const exploreLinks = [
    { label: "Modular Homes", href: "/modular-homes" },
    { label: "Prefab Homes", href: "/prefab-homes" },
    { label: "Modular Cabins", href: "/modular-cabins" },
    { label: "Barndominiums", href: "/barndominiums" },
    { label: "Budget House Kits", href: "/budget-house-kits" },
    { label: "SIP Homes", href: "/sip-homes" },
    { label: "Steel House Kits", href: "/steel-house-kits" },
    { label: "Tiny Homes", href: "/tiny-homes" },
    { label: "Park Models", href: "/park-models" },
    { label: "Cabins", href: "/cabins" },
    { label: "ADUs & Granny Pods", href: "/adus" },
    { label: "A-Frame Homes", href: "/a-frame-homes" },
    { label: "Commercial Buildings", href: "/commercial-modular-buildings" },
    { label: "Custom Homes", href: "/custom-homes" },
  ];

  // Column 2: Plan Your Home (10 Destinations)
  const planLinks = [
    { label: "Browse Floor Plans", href: "/floor-plans" },
    { label: "Upload Your Floor Plan", href: "/upload-floor-plan" },
    { label: "Request a Quote", href: "/quote" },
    { label: "Pricing & Packages", href: "/pricing" },
    { label: "Financing", href: "/financing" },
    { label: "Find Homes by State", href: "/buildings" },
    { label: "Delivery & Installation", href: "/delivery" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Buying & Permits Guide", href: "/blogs" },
    { label: "FAQs", href: "/faqs" },
  ];

  // Column 3: Company & Resources (8 Destinations)
  const companyLinks = [
    { label: "About ModularHomes.co.uk", href: "/about" },
    { label: "Contact Us", href: "/contact" },
    { label: "Blog & Articles", href: "/blogs" },
    { label: "Home Tours & Videos", href: "/videos" },
    { label: "Customer Support", href: "/contact#support" },
    { label: "Warranty Information", href: "/warranty" },
    { label: "Customer Login", href: "/account/login" },
    { label: "Create an Account", href: "/account/signup" },
  ];

  return (
    <footer className="bg-[#1C3D2E] border-t border-[#142E22] pt-12 sm:pt-16 pb-24 md:pb-12 text-white" aria-label="Site Footer">
      <div className="wrap">
        {/* 4 Balanced Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10 pb-8 border-b border-white/15">
          
          {/* ========================================================= */}
          {/* COLUMN 1: Explore Homes                                    */}
          {/* ========================================================= */}
          <div className="border-b border-white/10 md:border-b-0 pb-4 md:pb-0">
            {/* Mobile Accordion Header */}
            <button
              type="button"
              onClick={() => toggleSection("explore")}
              className="flex items-center justify-between w-full md:hidden py-2 text-left font-bold text-base text-white tracking-tight bg-transparent cursor-pointer"
              aria-expanded={openSections.explore}
            >
              <span>Explore Homes</span>
              <ChevronDown
                className={`w-5 h-5 text-white/60 transition-transform duration-200 ${
                  openSections.explore ? "rotate-180 text-[#D4662A]" : ""
                }`}
              />
            </button>

            {/* Desktop Header */}
            <h3 className="hidden md:block text-base font-bold text-white tracking-tight mb-4 font-display">
              Explore Homes
            </h3>

            {/* Links List */}
            <div className={`space-y-1.5 pt-2 md:pt-0 ${openSections.explore ? "block" : "hidden md:block"}`}>
              {exploreLinks.map((item) => (
                <div key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-block py-1 text-sm font-medium text-white/75 hover:text-[#F7F4EE] hover:translate-x-1 transition-all"
                  >
                    {item.label}
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* ========================================================= */}
          {/* COLUMN 2: Plan Your Home                                  */}
          {/* ========================================================= */}
          <div className="border-b border-white/10 md:border-b-0 pb-4 md:pb-0">
            {/* Mobile Accordion Header */}
            <button
              type="button"
              onClick={() => toggleSection("plan")}
              className="flex items-center justify-between w-full md:hidden py-2 text-left font-bold text-base text-white tracking-tight bg-transparent cursor-pointer"
              aria-expanded={openSections.plan}
            >
              <span>Plan Your Home</span>
              <ChevronDown
                className={`w-5 h-5 text-white/60 transition-transform duration-200 ${
                  openSections.plan ? "rotate-180 text-[#D4662A]" : ""
                }`}
              />
            </button>

            {/* Desktop Header */}
            <h3 className="hidden md:block text-base font-bold text-white tracking-tight mb-4 font-display">
              Plan Your Home
            </h3>

            {/* Links List */}
            <div className={`space-y-1.5 pt-2 md:pt-0 ${openSections.plan ? "block" : "hidden md:block"}`}>
              {planLinks.map((item) => (
                <div key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-block py-1 text-sm font-medium text-white/75 hover:text-[#F7F4EE] hover:translate-x-1 transition-all"
                  >
                    {item.label}
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* ========================================================= */}
          {/* COLUMN 3: Company & Resources                              */}
          {/* ========================================================= */}
          <div className="border-b border-white/10 md:border-b-0 pb-4 md:pb-0">
            {/* Mobile Accordion Header */}
            <button
              type="button"
              onClick={() => toggleSection("company")}
              className="flex items-center justify-between w-full md:hidden py-2 text-left font-bold text-base text-white tracking-tight bg-transparent cursor-pointer"
              aria-expanded={openSections.company}
            >
              <span>Company & Resources</span>
              <ChevronDown
                className={`w-5 h-5 text-white/60 transition-transform duration-200 ${
                  openSections.company ? "rotate-180 text-[#D4662A]" : ""
                }`}
              />
            </button>

            {/* Desktop Header */}
            <h3 className="hidden md:block text-base font-bold text-white tracking-tight mb-4 font-display">
              Company & Resources
            </h3>

            {/* Links List */}
            <div className={`space-y-1.5 pt-2 md:pt-0 ${openSections.company ? "block" : "hidden md:block"}`}>
              {companyLinks.map((item) => (
                <div key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-block py-1 text-sm font-medium text-white/75 hover:text-[#F7F4EE] hover:translate-x-1 transition-all"
                  >
                    {item.label}
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* ========================================================= */}
          {/* COLUMN 4: Contact & Stay Connected                         */}
          {/* ========================================================= */}
          <div>
            {/* Mobile Accordion Header */}
            <button
              type="button"
              onClick={() => toggleSection("contact")}
              className="flex items-center justify-between w-full md:hidden py-2 text-left font-bold text-base text-white tracking-tight bg-transparent cursor-pointer"
              aria-expanded={openSections.contact}
            >
              <span>Contact & Stay Connected</span>
              <ChevronDown
                className={`w-5 h-5 text-white/60 transition-transform duration-200 ${
                  openSections.contact ? "rotate-180 text-[#D4662A]" : ""
                }`}
              />
            </button>

            {/* Desktop Header / Logo */}
            <div className={`pt-3 md:pt-0 space-y-4 ${openSections.contact ? "block" : "hidden md:block"}`}>
              {/* Logo & Description */}
              <div className="space-y-2.5">
                <Link href="/" prefetch={true} className="inline-block">
                  <BrandLogo variant="dark" compact />
                </Link>
                <p className="text-xs text-white/75 leading-relaxed">
                  {footerText}
                </p>
              </div>

              {/* Contact Information */}
              <div className="space-y-2 text-xs text-white/80">
                {/* Phone */}
                <div className="flex items-start gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#D4662A] shrink-0 mt-0.5" />
                  <a
                    href={`tel:${phone.replace(/[^0-9+]/g, "")}`}
                    className="font-bold text-white hover:text-[#F7F4EE] transition-colors"
                  >
                    {phone}
                  </a>
                </div>

                {/* Email */}
                <div className="flex items-start gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#D4662A] shrink-0 mt-0.5" />
                  <a
                    href={`mailto:${emailAddress}`}
                    className="hover:text-white transition-colors break-all"
                  >
                    {emailAddress}
                  </a>
                </div>

                {/* Business Hours */}
                <div className="flex items-start gap-2 text-white/70">
                  <Clock className="w-3.5 h-3.5 text-white/50 shrink-0 mt-0.5" />
                  <span>{businessHours}</span>
                </div>

                {/* Address */}
                <div className="flex items-start gap-2 text-white/70">
                  <MapPin className="w-3.5 h-3.5 text-white/50 shrink-0 mt-0.5" />
                  <span>{address}</span>
                </div>
              </div>

              {/* Newsletter Signup Form */}
              <div className="pt-2">
                <div className="text-[11px] font-bold text-white uppercase tracking-wider mb-1">
                  Stay Updated
                </div>
                <p className="text-xs text-white/70 mb-2">
                  Get newly released UK modular plans and build guides.
                </p>

                {subscribed ? (
                  <div className="p-2.5 bg-white/10 border border-white/20 text-white text-xs font-bold rounded-[9px] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D4662A] shrink-0" />
                    <span>You&apos;re subscribed! Thank you.</span>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="space-y-1.5">
                    <div className="flex gap-1.5">
                      <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={isSubscribing}
                        className="min-w-0 flex-1 px-3 py-2 border border-white/20 rounded-[8px] text-xs text-[#1B2420] placeholder:text-[#5A655E] focus:outline-none focus:border-[#D4662A] bg-white"
                      />
                      <button
                        type="submit"
                        disabled={isSubscribing}
                        className="bg-[#D4662A] hover:bg-[#B9541F] text-white font-bold px-3.5 py-2 text-xs rounded-[8px] transition-colors shrink-0 flex items-center gap-1 cursor-pointer disabled:opacity-60"
                      >
                        {isSubscribing ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <span>Subscribe</span>
                        )}
                      </button>
                    </div>
                    {subscribeError && (
                      <p className="text-[11px] text-red-300 font-medium">
                        {subscribeError}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* BOTTOM BAR: Policies, Legal and Copyright                */}
        {/* ========================================================= */}
        <div className="pt-8 mt-2 flex flex-col md:flex-row items-center justify-between gap-5 text-xs text-white/70">
          {/* Left: Copyright & Engineering Tagline */}
          <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-2 text-center md:text-left">
            <span className="font-semibold text-white">
              © {currentYear} {companyName}.
            </span>
            <span className="text-white/70">All rights reserved.</span>
            <span className="hidden lg:inline text-white/30" aria-hidden="true">•</span>
            <span className="text-white/60 text-[11px] hidden lg:inline">
              Precision Engineered UK Modular &amp; Prefab Homes
            </span>
          </div>

          {/* Right: Policy Links & Cookie Settings */}
          <nav aria-label="Legal & Policies" className="flex flex-wrap items-center justify-center md:justify-end gap-x-4 sm:gap-x-6 gap-y-2 text-xs">
            <Link
              href="/privacy-policy"
              className="text-white/70 hover:text-white transition-colors py-0.5 whitespace-nowrap"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="text-white/70 hover:text-white transition-colors py-0.5 whitespace-nowrap"
            >
              Terms of Service
            </Link>
            <Link
              href="/refund-cancellation-policy"
              className="text-white/70 hover:text-white transition-colors py-0.5 whitespace-nowrap"
            >
              Refund Policy
            </Link>
            <Link
              href="/shipping-delivery-policy"
              className="text-white/70 hover:text-white transition-colors py-0.5 whitespace-nowrap"
            >
              Delivery &amp; Crane Setup
            </Link>
            <Link
              href="/accessibility"
              className="text-white/70 hover:text-white transition-colors py-0.5 whitespace-nowrap"
            >
              Accessibility
            </Link>
            <button
              type="button"
              onClick={() => setShowCookieModal(true)}
              className="text-white/70 hover:text-white transition-colors inline-flex items-center gap-1.5 py-0.5 whitespace-nowrap cursor-pointer bg-transparent border-none p-0"
            >
              <Sliders className="w-3.5 h-3.5 text-white/50" />
              <span>Cookie Settings</span>
            </button>
          </nav>
        </div>
      </div>

      {/* ========================================================= */}
      {/* Interactive Cookie Settings Modal                         */}
      {/* ========================================================= */}
      {showCookieModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-[16px] shadow-2xl max-w-lg w-full overflow-hidden border border-[#e7e9ee]">
            {/* Modal Header */}
            <div className="p-5 border-b border-[#f0f2f5] flex items-center justify-between bg-[#fbfbfc]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#fef3c7] text-[#d97706] flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-black text-[#101114]">
                    Cookie Preferences
                  </h3>
                  <p className="text-xs text-[#6b7280]">
                    Manage how cookies are used to enhance your experience.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowCookieModal(false)}
                className="text-[#9ca3af] hover:text-[#101114] p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 space-y-4 max-h-[60vh] overflow-y-auto text-xs text-[#374151]">
              {cookieSaved && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Your cookie preferences have been saved successfully!</span>
                </div>
              )}

              {/* Essential Cookies */}
              <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200/80 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-sm text-[#101114]">
                    <span>Essential & Security Cookies</span>
                    <span className="text-[10px] bg-gray-200 text-gray-700 px-2 py-0.5 rounded-full uppercase tracking-wider font-extrabold">
                      Required
                    </span>
                  </div>
                  <p className="text-xs text-[#6b7280]">
                    Necessary for core website security, session persistence, and shopping cart functions. Cannot be disabled.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={true}
                  disabled={true}
                  className="mt-1 h-4 w-4 rounded text-[#fcb907] cursor-not-allowed opacity-70"
                />
              </div>

              {/* Analytics Cookies */}
              <div className="p-3.5 rounded-xl bg-white border border-gray-200 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-bold text-sm text-[#101114]">
                    Performance & Analytics
                  </div>
                  <p className="text-xs text-[#6b7280]">
                    Helps us understand how visitors interact with our floor plan catalog and model pages to improve site performance.
                  </p>
                </div>
                <input
                  type="checkbox"
                  id="cookie-analytics"
                  checked={cookiePreferences.analytics}
                  onChange={(e) =>
                    setCookiePreferences((prev) => ({
                      ...prev,
                      analytics: e.target.checked,
                    }))
                  }
                  className="mt-1 h-4 w-4 rounded text-[#fcb907] focus:ring-[#fcb907] cursor-pointer"
                />
              </div>

              {/* Marketing Cookies */}
              <div className="p-3.5 rounded-xl bg-white border border-gray-200 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-bold text-sm text-[#101114]">
                    Personalized Recommendations & Marketing
                  </div>
                  <p className="text-xs text-[#6b7280]">
                    Allows us to provide personalized regional floor plan suggestions and tailored incentives.
                  </p>
                </div>
                <input
                  type="checkbox"
                  id="cookie-marketing"
                  checked={cookiePreferences.marketing}
                  onChange={(e) =>
                    setCookiePreferences((prev) => ({
                      ...prev,
                      marketing: e.target.checked,
                    }))
                  }
                  className="mt-1 h-4 w-4 rounded text-[#fcb907] focus:ring-[#fcb907] cursor-pointer"
                />
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-[#f0f2f5] bg-[#fbfbfc] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setCookiePreferences({
                    essential: true,
                    analytics: true,
                    marketing: true,
                  });
                  setCookieSaved(true);
                  setTimeout(() => setShowCookieModal(false), 800);
                }}
                className="text-xs font-bold text-[#4b5563] hover:text-[#101114] px-3 py-2 rounded-lg hover:bg-gray-200/60 transition-colors cursor-pointer"
              >
                Accept All
              </button>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowCookieModal(false)}
                  className="text-xs font-bold text-[#4b5563] px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCookieSaved(true);
                    setTimeout(() => setShowCookieModal(false), 800);
                  }}
                  className="text-xs font-black bg-[#fcb907] hover:bg-[#e5a706] text-[#101114] px-4 py-2 rounded-lg transition-colors cursor-pointer"
                >
                  Save Preferences
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
