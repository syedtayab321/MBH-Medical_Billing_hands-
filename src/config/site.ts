/**
 * Central brand configuration.
 * Update this file to rebrand the website without editing individual components.
 * Confirm all public business details and add verified social profile URLs before production launch.
 */
export const siteConfig = {
  name: "MBH",
  fullName: "Medical Billing Hands",
  legalName: "MBH Medical Billing Hands",
  tagline: "A stronger revenue cycle. More time for patient care.",
  logo: "/images/mbh-logo.png",
  favicon: "/favicon.svg",
  description: "Medical billing, medical coding and revenue cycle management support for healthcare providers across the United States.",
  contact: {
    email: "info@mdbcpro.com",
    phone: "+1 (786) 496-9960",
    phoneHref: "+17864969960",
    address: "936 SW First Avenue, Suite 203, Miami, FL 33130",
  },
  social: { facebook: "", linkedin: "", instagram: "", youtube: "" },
  branding: {
    primary: "#0876D1",
    secondary: "#102B5C",
    accent: "#20B9B0",
    background: "#F4F8FF",
  },
  seo: {
    title: "MBH Medical Billing Hands | Medical Billing & Revenue Cycle Management",
    description: "Explore medical billing, coding, denial management and revenue cycle management services from MBH Medical Billing Hands.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://mdbcpro.com",
  },
  media: { heroVideo: "/videos/home-hero.mp4", heroPoster: "/images/hero-poster.svg" },
  cta: { primary: "Get a Free Consultation", secondary: "Explore Our Services" },
  leadPopup: { enabled: true, delayMs: 9000, sessionKey: "mbh-lead-popup-shown" },
} as const;
