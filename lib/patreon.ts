import { siteConfig } from "@/lib/site";

export type TierColor = "bronze" | "silver" | "gold" | "dead";

export type PatreonTier = {
  name: string;
  /** Display price, e.g. "$5". */
  price: string;
  /** Shown next to the price, e.g. "/ month". */
  period?: string;
  description: string;
  /** Animated pixel banner (400x174) in /public/patreon. */
  image: string;
  /** Name of the lower tier whose benefits are included. */
  includes?: string;
  perks: string[];
  /** Optional scarcity note, e.g. "Only 1 spot". */
  limit?: string;
  cta: string;
  href: string;
  highlighted?: boolean;
  color: TierColor;
};

/**
 * Membership tiers shown in the Patreon section on the home page.
 * Keep in sync with https://www.patreon.com/c/stuckpixelstudio/membership
 */
export const patreonTiers: PatreonTier[] = [
  {
    name: "Bronze Pixel",
    image: "/patreon/bronze-pixel.webp",
    price: "$3",
    period: "/ month",
    description: "Thanks for being a Bronze Pixel.",
    perks: ["Your name in the credits", "Our last game, free"],
    cta: "Join Bronze",
    href: siteConfig.patreonMembership,
    color: "bronze",
  },
  {
    name: "Silver Pixel",
    image: "/patreon/silver-pixel.webp",
    price: "$5",
    period: "/ month",
    description: "Thanks for being a Silver Pixel.",
    includes: "Bronze Pixel",
    perks: ["Behind the scenes", "Assets from our games"],
    cta: "Join Silver",
    href: siteConfig.patreonMembership,
    highlighted: true,
    color: "silver",
  },
  {
    name: "Golden Pixel",
    image: "/patreon/golden-pixel.webp",
    price: "$10",
    period: "/ month",
    description: "Thanks for being a Golden Pixel.",
    includes: "Silver Pixel",
    perks: ["Early access to the game we're currently developing"],
    cta: "Join Golden",
    href: siteConfig.patreonMembership,
    color: "gold",
  },
  {
    name: "Dead Pixel",
    image: "/patreon/dead-pixel.webp",
    price: "$100",
    period: "/ month",
    description: "BIG THANKS FOR BEING A DEAD PIXEL.",
    includes: "Golden Pixel",
    perks: ["All our games, free"],
    limit: "Only 1 spot",
    cta: "Become the Dead Pixel",
    href: siteConfig.patreonMembership,
    color: "dead",
  },
];

export const patreonPerks = [
  { value: "From $3", label: "Per month" },
  { value: "Early", label: "Access to new games" },
  { value: "100%", label: "Indie & Latam" },
];
