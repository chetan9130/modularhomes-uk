"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Check, Search, MapPin, X, Building2, PoundSterling, BedDouble, Bath, ShieldCheck } from "lucide-react";
import { HomeTypeCategoryItem } from "@/lib/publicData";

export interface OptionItem {
  label: string;
  value: string;
  count?: number | string;
  subtitle?: string;
}

interface CustomDropdownProps {
  label: string;
  icon?: React.ReactNode;
  value: string;
  options: OptionItem[];
  onChange: (val: string) => void;
}

function CustomDropdown({ label, icon, value, options, onChange }: CustomDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const selectedOption = options.find((opt) => opt.value === value) || options[0];
  const isCustomSelected = value !== options[0]?.value;

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className={`w-full border rounded-[12px] p-3 sm:px-3.5 sm:py-2.5 bg-white flex flex-col justify-center text-left transition-all duration-150 cursor-pointer select-none relative ${
          open
            ? "border-[#1C3D2E] ring-2 ring-[#1C3D2E]/20 shadow-xs"
            : isCustomSelected
            ? "border-[#1C3D2E] bg-[#F7F4EE]/60"
            : "border-[#E5DFD3] hover:border-[#1C3D2E]/60"
        }`}
      >
        <div className="flex items-center justify-between gap-1 mb-0.5 pointer-events-none">
          <span className="flex items-center gap-1.5 text-[10.5px] font-extrabold text-[#5A655E] uppercase tracking-wider">
            {icon}
            <span>{label}</span>
          </span>
          {isCustomSelected && (
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4662A]" />
          )}
        </div>
        <div className="flex items-center justify-between font-extrabold text-sm text-[#1B2420]">
          <span className="truncate pr-1.5">{selectedOption?.label || value}</span>
          <ChevronDown
            className={`w-4 h-4 text-[#D4662A] shrink-0 transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
          />
        </div>
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 right-0 top-[calc(100%+6px)] bg-white border border-[#E5DFD3] rounded-xl shadow-2xl z-[999] py-1.5 max-h-72 overflow-y-auto ring-1 ring-black/5 animate-in fade-in zoom-in-95 duration-150"
        >
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                className={`w-full text-left px-3.5 py-2 text-xs font-bold transition-colors flex items-center justify-between cursor-pointer ${
                  isSelected
                    ? "bg-[#1C3D2E] text-white font-bold"
                    : "text-[#1B2420] hover:bg-[#F7F4EE] hover:text-[#1C3D2E]"
                }`}
              >
                <div className="flex flex-col truncate pr-2">
                  <span className="truncate">{option.label}</span>
                  {option.subtitle && (
                    <span className={`text-[10px] font-medium truncate ${isSelected ? "text-white/75" : "text-[#5A655E]"}`}>
                      {option.subtitle}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1.5 shrink-0 ml-2">
                  {option.count !== undefined && (
                    <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-md ${
                      isSelected ? "bg-white/20 text-white" : "bg-[#F7F4EE] text-[#5A655E]"
                    }`}>
                      {option.count}
                    </span>
                  )}
                  {isSelected && (
                    <Check className="w-3.5 h-3.5 text-[#D4662A] stroke-[3]" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

const DEFAULT_HOME_TYPES: OptionItem[] = [
  { label: "All Types", value: "All Types", subtitle: "All engineered models" },
  { label: "Modular Homes", value: "Modular Homes", subtitle: "Full factory turnkey residences" },
  { label: "Prefab Homes", value: "Prefab Homes", subtitle: "High-performance modular packages" },
  { label: "Barndominiums", value: "Barndominiums", subtitle: "Steel shop homes & open layouts" },
  { label: "Budget House Kits", value: "Budget House Kits", subtitle: "Affordable timber-frame kits (installation excluded)" },
  { label: "SIP Homes", value: "SIP Homes", subtitle: "High-performance SIP panel homes (energy-efficient)" },
  { label: "Steel House Kits", value: "Steel House Kits", subtitle: "16-gauge steel shells (installation included)" },
  { label: "Tiny Homes", value: "Tiny Homes", subtitle: "Micro living & compact suites" },
  { label: "Park Models", value: "Park Models", subtitle: "Resort-grade RV & park cottages" },
  { label: "Cabins", value: "Cabins", subtitle: "Milled solid log & mountain cabins" },
  { label: "ADUs & Granny Pods", value: "ADUs & Granny Pods", subtitle: "Backyard suites & guest units" },
  { label: "A-Frames", value: "A-Frame Homes", subtitle: "Glass-gable alpine models" },
  { label: "Commercial Buildings", value: "Commercial Buildings", subtitle: "Steel office & retail facilities" },
];

const BUDGET_OPTIONS: OptionItem[] = [
  { label: "Any budget", value: "Any Budget", subtitle: "All price tiers" },
  { label: "Under £75,000", value: "under-75k", subtitle: "House kits & compact annexes" },
  { label: "£75,000 – £150,000", value: "75k-150k", subtitle: "Cabins & single-storey homes" },
  { label: "£150,000 – £250,000", value: "150k-250k", subtitle: "Popular barn & family homes" },
  { label: "£250,000+", value: "250k-plus", subtitle: "Bespoke multi-storey residences" },
];

const BEDROOM_OPTIONS: OptionItem[] = [
  { label: "Any", value: "any", subtitle: "All layouts" },
  { label: "1 Bedroom", value: "1", subtitle: "Studio & annexes" },
  { label: "2 Bedrooms", value: "2", subtitle: "Compact & lodges" },
  { label: "3 Bedrooms", value: "3", subtitle: "Family-sized homes" },
  { label: "4+ Bedrooms", value: "4", subtitle: "Large family estates" },
];

const BATHROOM_OPTIONS: OptionItem[] = [
  { label: "Any", value: "any", subtitle: "All floor plans" },
  { label: "1 Bath", value: "1", subtitle: "Single bathroom" },
  { label: "2 Baths", value: "2", subtitle: "Dual full bathrooms" },
  { label: "3+ Baths", value: "3", subtitle: "Multi-bath & en-suites" },
];

interface HomeSearchBoxProps {
  categories?: (HomeTypeCategoryItem | { name: string; slug?: string; productCount?: number; tagline?: string })[];
  totalModelsCount?: number;
  onFilterChange?: (filters: {
    homeType: string;
    budget: string;
    bedrooms: string;
    bathrooms: string;
    location: string;
  }) => void;
}

export default function HomeSearchBox({
  categories = [],
  totalModelsCount,
  onFilterChange,
}: HomeSearchBoxProps) {
  const router = useRouter();
  const [homeType, setHomeType] = useState("All Types");
  const [budget, setBudget] = useState("Any Budget");
  const [bedrooms, setBedrooms] = useState("any");
  const [bathrooms, setBathrooms] = useState("any");
  const [location, setLocation] = useState("");

  // Build dynamic home type options with counts when provided
  const homeTypeOptions = useMemo<OptionItem[]>(() => {
    if (!categories || categories.length === 0) {
      return DEFAULT_HOME_TYPES;
    }

    const dynamicItems: OptionItem[] = [
      {
        label: "All Types",
        value: "All Types",
        count: totalModelsCount || undefined,
        subtitle: "Full engineered catalog",
      },
    ];

    categories.forEach((cat) => {
      dynamicItems.push({
        label: cat.name,
        value: cat.name,
        count: cat.productCount && cat.productCount > 0 ? cat.productCount : undefined,
        subtitle: cat.tagline || undefined,
      });
    });

    return dynamicItems;
  }, [categories, totalModelsCount]);

  const hasActiveFilters =
    homeType !== "All Types" ||
    budget !== "Any Budget" ||
    bedrooms !== "any" ||
    bathrooms !== "any" ||
    location.trim() !== "";

  const handleReset = () => {
    setHomeType("All Types");
    setBudget("Any Budget");
    setBedrooms("any");
    setBathrooms("any");
    setLocation("");
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onFilterChange) {
      onFilterChange({ homeType, budget, bedrooms, bathrooms, location });
    }

    const params = new URLSearchParams();
    if (homeType !== "All Types") params.set("category", homeType);
    if (budget !== "Any Budget") params.set("budget", budget);
    if (bedrooms !== "any") params.set("beds", bedrooms);
    if (bathrooms !== "any") params.set("baths", bathrooms);
    if (location.trim()) params.set("location", location.trim());

    const query = params.toString();
    router.push(`/buildings${query ? `?${query}` : ""}`);
  };

  const handleQuickFilter = (type: string, val: string) => {
    if (type === "category") {
      setHomeType(val);
      if (val === "Modular Homes") router.push("/modular-homes");
      else if (val === "Barndominiums") router.push("/barndominiums");
      else if (val === "Cabins") router.push("/cabins");
      else router.push(`/buildings?category=${encodeURIComponent(val)}`);
    } else if (type === "budget") {
      setBudget(val);
      router.push(`/buildings?budget=${encodeURIComponent(val)}`);
    } else if (type === "beds") {
      setBedrooms(val);
      router.push(`/buildings?beds=${encodeURIComponent(val)}`);
    }
  };

  return (
    <section className="-mt-8 sm:-mt-10 pb-4 relative z-20">
      <div className="wrap">
        <div className="bg-white rounded-2xl p-3.5 sm:p-4.5 shadow-[0_12px_35px_rgba(27,36,32,0.12)] border border-[#E5DFD3]">
          {/* Compact Floating Search Form */}
          <form
            onSubmit={handleSearch}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-[repeat(5,1fr)_165px] gap-2 sm:gap-2.5 items-stretch"
          >
            {/* 1. Home Type */}
            <CustomDropdown
              label="Home Type"
              icon={<Building2 className="w-3 h-3 text-[#D4662A]" />}
              value={homeType}
              options={homeTypeOptions}
              onChange={setHomeType}
            />

            {/* 2. Budget */}
            <CustomDropdown
              label="Budget"
              icon={<PoundSterling className="w-3 h-3 text-[#D4662A]" />}
              value={budget}
              options={BUDGET_OPTIONS}
              onChange={setBudget}
            />

            {/* 3. Bedrooms */}
            <CustomDropdown
              label="Bedrooms"
              icon={<BedDouble className="w-3 h-3 text-[#D4662A]" />}
              value={bedrooms}
              options={BEDROOM_OPTIONS}
              onChange={setBedrooms}
            />

            {/* 4. Bathrooms */}
            <CustomDropdown
              label="Bathrooms"
              icon={<Bath className="w-3 h-3 text-[#D4662A]" />}
              value={bathrooms}
              options={BATHROOM_OPTIONS}
              onChange={setBathrooms}
            />

            {/* 5. Location / Postcode */}
            <div className={`border rounded-[12px] p-3 sm:px-3.5 sm:py-2.5 bg-white flex flex-col justify-center transition-all ${
              location.trim()
                ? "border-[#1C3D2E] bg-[#F7F4EE]/60"
                : "border-[#E5DFD3] hover:border-[#1C3D2E]/60 focus-within:border-[#1C3D2E] focus-within:ring-2 focus-within:ring-[#1C3D2E]/20"
            }`}>
              <div className="flex items-center justify-between mb-0.5">
                <label className="flex items-center gap-1.5 text-[10.5px] font-extrabold text-[#5A655E] uppercase tracking-wider">
                  <MapPin className="w-3 h-3 text-[#D4662A]" />
                  <span>Postcode</span>
                </label>
                {location.trim() && (
                  <button
                    type="button"
                    onClick={() => setLocation("")}
                    className="text-[#5A655E] hover:text-[#1B2420] cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  placeholder="Enter UK Postcode"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-transparent font-bold text-sm text-[#1B2420] focus:outline-none placeholder:text-[#7A847E] placeholder:font-normal"
                />
              </div>
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="bg-[#D4662A] hover:bg-[#B9541F] text-white font-black w-full h-[52px] sm:h-auto min-h-[50px] text-sm sm:text-base flex items-center justify-center gap-2 rounded-[12px] transition-all shadow-sm hover:shadow-md cursor-pointer hover:scale-[1.01] active:scale-[0.99]"
            >
              <span>Search Homes</span>
              <Search className="w-4 h-4 stroke-[2.5]" />
            </button>
          </form>

          {/* Quick Filter Suggestion Pills */}
          <div className="mt-3 pt-2.5 border-t border-[#E5DFD3]/70 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A655E]">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth py-0.5 md:flex-wrap md:overflow-visible">
              <span className="text-[11px] font-bold text-[#5A655E] shrink-0 mr-1">
                Popular Searches:
              </span>
              <button
                type="button"
                onClick={() => handleQuickFilter("category", "Modular Homes")}
                className={`shrink-0 whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  homeType === "Modular Homes"
                    ? "bg-[#1C3D2E] text-white font-black shadow-xs"
                    : "bg-[#F7F4EE] hover:bg-[#EFECE4] text-[#3E4943]"
                }`}
              >
                Modular Homes
              </button>
              <button
                type="button"
                onClick={() => handleQuickFilter("category", "Barndominiums")}
                className={`shrink-0 whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  homeType === "Barndominiums"
                    ? "bg-[#1C3D2E] text-white font-black shadow-xs"
                    : "bg-[#F7F4EE] hover:bg-[#EFECE4] text-[#3E4943]"
                }`}
              >
                Barn Homes
              </button>
              <button
                type="button"
                onClick={() => handleQuickFilter("category", "Cabins")}
                className={`shrink-0 whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  homeType === "Cabins"
                    ? "bg-[#1C3D2E] text-white font-black shadow-xs"
                    : "bg-[#F7F4EE] hover:bg-[#EFECE4] text-[#3E4943]"
                }`}
              >
                Cabins
              </button>
              <button
                type="button"
                onClick={() => handleQuickFilter("budget", "under-75k")}
                className={`shrink-0 whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  budget === "under-75k"
                    ? "bg-[#1C3D2E] text-white font-black shadow-xs"
                    : "bg-[#F7F4EE] hover:bg-[#EFECE4] text-[#3E4943]"
                }`}
              >
                Under £75K
              </button>
              <button
                type="button"
                onClick={() => handleQuickFilter("beds", "3")}
                className={`shrink-0 whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  bedrooms === "3"
                    ? "bg-[#1C3D2E] text-white font-black shadow-xs"
                    : "bg-[#F7F4EE] hover:bg-[#EFECE4] text-[#3E4943]"
                }`}
              >
                3 Bedrooms
              </button>
            </div>

            <div className="flex items-center justify-center md:justify-end gap-1.5 text-[11.5px] font-bold text-[#3E4943] pt-2 md:pt-0 border-t md:border-t-0 border-[#E5DFD3]/70 shrink-0 w-full md:w-auto">
              <ShieldCheck className="w-4 h-4 text-[#D4662A] shrink-0" />
              <span>UK Building Regs Certified &amp; Turnkey Delivery</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
