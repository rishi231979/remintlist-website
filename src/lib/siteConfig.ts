export type NavLink = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export const siteConfig = {
  siteName: "Remintlist",
  tagline: "Turn your email list into a revenue channel.",
  description:
    "Remintlist helps companies monetize their existing email lists through enhanced, managed email marketing — without the overhead of running it in-house.",
  url: "https://remintlist.com",
  formspreeEndpoint: "https://formspree.io/f/xrenjqoy",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Pricing", href: "/pricing" },
    { label: "Calculator", href: "/calculator" },
    { label: "About", href: "/about" },
  ] satisfies NavLink[],
  socials: [
    { label: "Twitter", href: "https://twitter.com/remintlist" },
    { label: "LinkedIn", href: "https://linkedin.com/company/remintlist" },
  ] satisfies SocialLink[],
};

export type SiteConfig = typeof siteConfig;
