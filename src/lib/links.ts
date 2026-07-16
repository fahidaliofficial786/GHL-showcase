// Central place for all external links, sites and social profiles.
// Icons for social platforms use simple-icons CDN (colored by slug) so we
// always render the official brand mark, no API key needed.

export type SiteLink = {
  label: string;
  url: string;
  domain: string; // used for favicon
  description: string;
};

export const sites: SiteLink[] = [
  {
    label: "FHDtech",
    url: "https://fhdtech.com",
    domain: "fhdtech.com",
    description: "Main agency site",
  },
  {
    label: "Portfolio",
    url: "https://portfolio.fhdtech.com",
    domain: "portfolio.fhdtech.com",
    description: "Full personal portfolio",
  },
  {
    label: "GHL for Agencies",
    url: "https://ghl.fhdtech.com",
    domain: "ghl.fhdtech.com",
    description: "GoHighLevel snapshots & builds",
  },
  {
    label: "FHDtech App",
    url: "https://app.fhdtech.com",
    domain: "app.fhdtech.com",
    description: "Client portal & tooling",
  },
  {
    label: "AI SEO Audit",
    url: "https://aiseo.fhdtech.com",
    domain: "aiseo.fhdtech.com",
    description: "Free AI-powered SEO audit",
  },
];

// Google's favicon service is reliable, needs no key, and returns the site's
// real logo/favicon — perfect for showcasing the FHDtech properties.
export function faviconUrl(domain: string, size = 64) {
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=${size}`;
}

export type SocialLink = {
  label: string;
  url: string;
  slug: string; // simple-icons slug
  color: string; // brand color hex (no #) for the icon
};

export const socials: SocialLink[] = [
  { label: "Instagram", url: "https://www.instagram.com/fahidaliofficial", slug: "instagram", color: "E4405F" },
  { label: "Facebook", url: "https://facebook.com/fahidaliofficial", slug: "facebook", color: "1877F2" },
  { label: "TikTok", url: "https://vm.tiktok.com/fahidaliofficial", slug: "tiktok", color: "0f172a" },
  { label: "GitHub", url: "https://github.com/fahidaliofficial", slug: "github", color: "0f172a" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/fahidaliofficial", slug: "linkedin", color: "0a66c2" },
  { label: "X / Twitter", url: "https://twitter.com/fahidali0", slug: "x", color: "0f172a" },
  { label: "YouTube", url: "https://youtube.com/@FHDtech", slug: "youtube", color: "FF0000" },
  { label: "Telegram", url: "https://t.me/Fahidaliofficial", slug: "telegram", color: "26A5E4" },
  { label: "Fiverr", url: "https://www.fiverr.com/fahidaliofficia", slug: "fiverr", color: "1DBF73" },
];

export const WHATSAPP_URL =
  "https://wa.me/+923484103239?text=Hello-I-Need-Help";
export const CALENDLY_URL =
  "https://calendly.com/fahidaliofficial/30min?back=1";
export const FORMSPREE_ENDPOINT = "https://formspree.io/f/xeorkqnk";
export const EMAIL = "hello@fhdtech.com";

// simple-icons CDN — always the official brand mark.
// LinkedIn was removed from simple-icons for brand-policy reasons, so we
// fall back to Iconify's mdi:linkedin for that one.
export function socialIconUrl(slug: string, color: string) {
  if (slug === "linkedin") {
    return `https://api.iconify.design/mdi/linkedin.svg?color=%23${color}`;
  }
  return `https://cdn.simpleicons.org/${slug}/${color}`;
}
