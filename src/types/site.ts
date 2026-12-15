export type SocialPlatform = "github" | "linkedin" | "email";

export interface SocialLink {
  label: string;
  href: string;
  platform: SocialPlatform;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface MediaAsset {
  imageSrc: string;
  respImageSrc?: string;
  videoSrc?: string;
  alt: string;
}

export interface SiteConfig {
  firstName: string;
  lastName: string;
  fullName: string;
  initials: string;
  roleTitle: string;
  tagline: string;
  heroBio: string[];
  manifestoTitle: string;
  manifestoBody: string;
  midNoteTitle: string;
  midNoteBody: string;
  locationLabel: string;
  coordinates: string;
  coordinateLines: [string, string];
  locationUrl: string;
  addressLines: string[];
  email: string;
  barcodeLabel: string;
  barcodeHref: string;
  heroTags: string[];
  footerTags: string[];
  footerInvite: string;
  footerAside: string;
  navLinks: NavLinkItem[];
  socials: SocialLink[];
  copyright: string;
}
