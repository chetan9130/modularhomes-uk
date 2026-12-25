import { supabaseAdmin, isSupabaseConfigured } from "./supabase";

export interface PublicGlobalSettings {
  companyName: string;
  logoUrl: string;
  logoSize?: number;
  faviconUrl: string;
  phone: string;
  email: string;
  address: string;
  businessHours?: string;
  socialLinks: Record<string, string>;
  announcementEnabled: boolean;
  announcementText: string;
  announcementLink: string;
  navLinks: Array<{ label: string; href: string }>;
  footerText: string;
  footerLinks: Array<{ label: string; href: string }>;
  defaultSeoTitle: string;
  defaultMetaDescription: string;
  ctaLabel: string;
  ctaLink: string;
}

export const DEFAULT_SETTINGS: PublicGlobalSettings = {
  companyName: "ModularHomes.co.uk",
  logoUrl: "/modularhomes-uk-logo.svg",
  logoSize: 44,
  faviconUrl: "/favicon.ico",
  phone: "+44 (0) 20 7946 0821",
  email: "hello@modularhomes.co.uk",
  address: "UK Manufacturing Hub & Nationwide Delivery Across England, Scotland & Wales",
  businessHours: "Mon – Fri: 8:30 AM – 6:00 PM GMT",
  socialLinks: {
    facebook: "https://facebook.com/modularhomesuk",
    instagram: "https://instagram.com/modularhomesuk",
    youtube: "https://youtube.com/@modularhomesuk",
    tiktok: "https://tiktok.com/@modularhomesuk",
    twitter: "",
    linkedin: "",
  },
  announcementEnabled: true,
  announcementText: "MODULAR & PREFAB HOMES FOR THE UK",
  announcementLink: "/buildings",
  navLinks: [
    { label: "Modular Homes", href: "/modular-homes" },
    { label: "Prefab Homes", href: "/prefab-homes" },
    { label: "Barndominiums", href: "/barndominiums" },
    { label: "House Kits", href: "/house-kits" },
    { label: "Tiny Homes", href: "/tiny-homes" },
    { label: "Park Models", href: "/park-models" },
    { label: "Cabins", href: "/cabins" },
    { label: "ADUs & Granny Pods", href: "/adus" },
    { label: "A-Frames", href: "/a-frame-homes" },
    { label: "Commercial", href: "/commercial-modular-buildings" },
  ],
  footerText: "ModularHomes.co.uk delivers precision-engineered modular homes, prefab house kits, contemporary barn homes, cabins, and granny annexes across the UK.",
  footerLinks: [
    { label: "Modular Homes", href: "/modular-homes" },
    { label: "Cabins", href: "/cabins" },
    { label: "Barndominiums", href: "/barndominiums" },
    { label: "ADUs", href: "/adus" },
    { label: "Floor Plans", href: "/floor-plans" },
    { label: "Video Gallery", href: "/videos" },
    { label: "Quote Wizard", href: "/quote" },
  ],
  defaultSeoTitle: "ModularHomes.co.uk | Your Land. Your Home. Built Smarter.",
  defaultMetaDescription: "Explore modular homes, prefab house kits, barn homes, cabins, granny annexes and turnkey builds across the UK.",
  ctaLabel: "Get a Quote",
  ctaLink: "/quote",
};

let inMemorySettings: PublicGlobalSettings = { ...DEFAULT_SETTINGS };

export function readSettingsFromStore(): PublicGlobalSettings {
  try {
    if (typeof window === "undefined") {
      const fs = require("fs");
      const path = require("path");
      const dataDir = path.join(process.cwd(), "src", "data");
      const settingsFile = path.join(dataDir, "custom_settings.json");
      if (fs.existsSync(settingsFile)) {
        const data = fs.readFileSync(settingsFile, "utf-8");
        const parsed = JSON.parse(data);
        return {
          ...DEFAULT_SETTINGS,
          ...parsed,
          socialLinks: { ...DEFAULT_SETTINGS.socialLinks, ...(parsed?.socialLinks || {}) },
        };
      }
    }
  } catch {}
  return inMemorySettings;
}

export function writeSettingsToStore(settings: Partial<PublicGlobalSettings>): PublicGlobalSettings {
  try {
    const current = readSettingsFromStore();
    const updated: PublicGlobalSettings = {
      ...current,
      ...settings,
      socialLinks: {
        ...current.socialLinks,
        ...(settings.socialLinks || {}),
      },
    };
    inMemorySettings = updated;
    if (typeof window === "undefined") {
      const fs = require("fs");
      const path = require("path");
      const dataDir = path.join(process.cwd(), "src", "data");
      const settingsFile = path.join(dataDir, "custom_settings.json");
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }
      fs.writeFileSync(settingsFile, JSON.stringify(updated, null, 2), "utf-8");
    }
    return updated;
  } catch (error) {
    console.error("Error writing settings:", error);
    return inMemorySettings;
  }
}

export async function getPublicGlobalSettings(): Promise<PublicGlobalSettings> {
  const localSettings = readSettingsFromStore();

  try {
    if (!isSupabaseConfigured()) {
      return localSettings;
    }

    const { data: raw, error } = await supabaseAdmin
      .from("global_settings")
      .select("*")
      .limit(1)
      .maybeSingle();

    if (error || !raw) return localSettings;

    let socialLinks = localSettings.socialLinks;
    try {
      const rawSocial = raw.social_links || raw.socialLinks;
      if (rawSocial) {
        const parsed = typeof rawSocial === "string" ? JSON.parse(rawSocial) : rawSocial;
        socialLinks = { ...localSettings.socialLinks, ...parsed };
      }
    } catch {}

    let navLinks = localSettings.navLinks;
    try {
      const rawNav = raw.header_navigation || raw.nav_links || raw.navLinks;
      if (rawNav) {
        navLinks = typeof rawNav === "string" ? JSON.parse(rawNav) : rawNav;
      }
    } catch {}

    let footerLinks = localSettings.footerLinks;
    try {
      const rawFoot = raw.footer_navigation || raw.footer_links || raw.footerLinks;
      if (rawFoot) {
        footerLinks = typeof rawFoot === "string" ? JSON.parse(rawFoot) : rawFoot;
      }
    } catch {}

    let parsedHeaderVisibility: Record<string, any> = {};
    try {
      const rawHv = raw.header_visibility || raw.headerVisibility;
      if (rawHv) {
        parsedHeaderVisibility = typeof rawHv === "string" ? JSON.parse(rawHv) : rawHv;
      }
    } catch {}

    const rawLogoSize = Number(
      raw.logo_size ?? raw.logoSize ?? parsedHeaderVisibility?.logoSize ?? localSettings.logoSize ?? 56
    );
    const logoSize = Number.isFinite(rawLogoSize) && rawLogoSize >= 28 && rawLogoSize <= 96 ? rawLogoSize : 56;

    const merged: PublicGlobalSettings = {
      companyName: raw.company_name || raw.companyName || localSettings.companyName,
      logoUrl: raw.logo_url || raw.logoUrl || localSettings.logoUrl,
      logoSize,
      faviconUrl: raw.favicon_url || raw.faviconUrl || localSettings.faviconUrl,
      phone: raw.phone || localSettings.phone,
      email: raw.email || localSettings.email || "hello@modularhomes.co.uk",
      address: raw.address || localSettings.address,
      businessHours: raw.business_hours || raw.businessHours || localSettings.businessHours,
      socialLinks: socialLinks || localSettings.socialLinks,
      announcementEnabled: raw.announcement_enabled ?? raw.announcementEnabled ?? localSettings.announcementEnabled,
      announcementText: raw.announcement_text || raw.announcementText || localSettings.announcementText,
      announcementLink: raw.announcement_link || raw.announcementLink || localSettings.announcementLink,
      navLinks: navLinks || localSettings.navLinks,
      footerText: raw.footer_text || raw.footerText || localSettings.footerText,
      footerLinks: footerLinks || localSettings.footerLinks,
      defaultSeoTitle: raw.default_seo_title || raw.defaultSeoTitle || localSettings.defaultSeoTitle,
      defaultMetaDescription: raw.default_meta_description || raw.default_seo_desc || raw.defaultMetaDescription || localSettings.defaultMetaDescription,
      ctaLabel: raw.cta_label || raw.ctaLabel || localSettings.ctaLabel,
      ctaLink: raw.cta_link || raw.ctaLink || localSettings.ctaLink,
    };

    return merged;
  } catch (error) {
    console.warn("Could not fetch global settings from Supabase, using local settings:", error);
    return localSettings;
  }
}
