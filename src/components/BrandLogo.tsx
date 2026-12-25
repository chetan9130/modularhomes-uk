import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
  compact?: boolean;
}

export default function BrandLogo({
  variant = "light",
  className = "",
  compact = false,
}: BrandLogoProps) {
  const iconFill = variant === "dark" ? "#F7F4EE" : "#1C3D2E";
  const textFill = variant === "dark" ? "#FFFFFF" : "#1B2420";
  const dividerColor = variant === "dark" ? "rgba(255,255,255,0.28)" : "rgba(28,61,46,0.28)";

  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      {/* Minimalist Pitched-Roof House Mark */}
      <svg
        viewBox="0 0 44 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={compact ? "w-7 h-6 shrink-0" : "w-8 h-7 sm:w-9 sm:h-8 shrink-0"}
        aria-hidden="true"
      >
        <path
          d="M2 19.5L22 2L42 19.5V36H34V22.8L22 12.4L10 22.8V36H2V19.5Z"
          fill={iconFill}
        />
      </svg>

      {/* Vertical Divider */}
      <span
        aria-hidden="true"
        className="w-px h-6 sm:h-7 shrink-0"
        style={{ backgroundColor: dividerColor }}
      />

      {/* Brand Wordmark */}
      <span
        className={`font-sans font-extrabold uppercase tracking-[0.04em] leading-none whitespace-nowrap ${
          compact ? "text-[13px] sm:text-[15px]" : "text-[14px] xs:text-[16px] sm:text-[19px] md:text-[21px]"
        }`}
        style={{ color: textFill }}
      >
        MODULARHOMES.CO.UK
      </span>
    </span>
  );
}
