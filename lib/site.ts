import type { IconType } from "react-icons";
import { FaInstagram, FaItchIo, FaPatreon, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export const siteConfig = {
  name: "Stuck Pixel Studio",
  tagline: "A Gamedev Boyband",
  url: "https://stuckpixelstudio.com",
  description:
    "We're Stuck Pixel Studio — a Latin American boy band that makes video games. Three friends, one mission: to create weird, fun, and fresh indie gaming experiences.",
  email: "social.media@stuckpixelstudio.com",
  patreon: "https://www.patreon.com/c/stuckpixelstudio",
  patreonMembership: "https://www.patreon.com/c/stuckpixelstudio/membership",
  itch: "https://stuck-pixel-studio.itch.io/",
  pressKit:
    "https://drive.google.com/drive/folders/1NKPyUVWevpVEFZF_rc60uWxvmK72H8iF?usp=sharing",
  twitterHandle: "@stuckpixelgame",
} as const;

export type SocialLink = { name: string; href: string; icon: IconType };

export const socialLinks: SocialLink[] = [
  {
    name: "X (Formerly Twitter)",
    href: "https://x.com/stuckpixelgame",
    icon: FaXTwitter,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/stuckpixelstudio",
    icon: FaInstagram,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@stuckpixelstudio",
    icon: FaYoutube,
  },
];

export const studioLinks: SocialLink[] = [
  { name: "Patreon", href: siteConfig.patreon, icon: FaPatreon },
  { name: "Itch.io", href: siteConfig.itch, icon: FaItchIo },
  ...socialLinks,
];

/** Section anchors on the home page. Prefixed with "/" so they also work from sub-pages. */
export const navItems = [
  { label: "Home", href: "/#home" },
  { label: "Games", href: "/#games" },
  { label: "About", href: "/#about" },
  { label: "Patreon", href: "/#patreon" },
  { label: "Contact", href: "/#contact" },
];
