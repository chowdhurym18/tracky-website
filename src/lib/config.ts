/**
 * Single source of truth for launch-time site constants.
 *
 * After the App Store launch, update `appStoreUrl` with the real listing URL and
 * set `appStoreLive` to `true`. Every "Download on the App Store" button across
 * the site reads from here, so the whole site updates from this one edit.
 */
export const SITE = {
  name: "Tracky",
  /** App Store descriptor / positioning line (CLAUDE.md V41). */
  tagline: "Identity Growth",
  description:
    "Tracky is a calm habit-building companion for iPhone. Every promise you keep is a vote for who you're becoming — turning small commitments into momentum, identity, and growth.",
  /** Canonical site URL. Update when the production domain is final. */
  url: "https://tracky.app",
  supportEmail: "trackysupport@gmail.com",

  /**
   * Pre-launch placeholder. After App Store approval, paste the real
   * `https://apps.apple.com/app/idXXXXXXXXX` URL here.
   */
  appStoreUrl: "#",
  /** When `false`, the App Store button shows a non-pushy "Coming soon" state. */
  appStoreLive: false,

  /** Minimum supported platform, surfaced in copy. */
  platform: "iPhone · iOS 18+",
} as const;

/** Primary navigation links used by the Navbar and Footer. */
export const NAV_LINKS = [
  { label: "Features", href: "/#features" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Growth", href: "/#growth" },
  { label: "FAQ", href: "/#faq" },
  { label: "Support", href: "/support" },
] as const;
