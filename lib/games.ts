export type GameLinkKind =
  | "steam"
  | "itch"
  | "newgrounds"
  | "google-play"
  | "gx-games"
  | "patreon"
  | "trailer"
  | "website"
  | "other";

export type GameLink = {
  label: string;
  href: string;
  kind: GameLinkKind;
  /** Short helper text shown under the label. */
  note?: string;
  /** Highlighted as the main call to action. */
  primary?: boolean;
};

export type GameStatus = "released" | "coming-soon" | "jam";

export type Game = {
  slug: string;
  title: string;
  tagline: string;
  /** Short text for cards and meta descriptions (~160 chars max). */
  summary: string;
  /** Long-form description, one string per paragraph. */
  description: string[];
  image: string;
  imageWidth: number;
  imageHeight: number;
  /** Optional looping gameplay clip shown on the game page. */
  video?: string;
  tag: string;
  genres: string[];
  platforms: string[];
  status: GameStatus;
  releaseLabel: string;
  /** Accent used for glows and borders on the game page. */
  accent: "red" | "blue" | "green" | "purple" | "amber";
  links: GameLink[];
  featured?: boolean;
};

export const games: Game[] = [
  {
    slug: "lavatro",
    title: "Lavatro",
    tagline: "Build a load. Wash it. Score big.",
    summary:
      "Lavatro is a clothes builder where you wash to get as many points as possible. Our biggest project yet — coming to Steam.",
    description: [
      "Lavatro is a clothes builder where you will wash to get as many points as possible.",
      "It's our biggest project yet, and it's coming to Steam.",
      "Wishlisting is the best way to support us: Steam will notify you the moment it launches.",
    ],
    image: "/games/lavatro.png",
    imageWidth: 1280,
    imageHeight: 720,
    video: "/clip.mp4",
    tag: "Next Project",
    genres: ["Builder", "Score Attack"],
    platforms: ["PC (Steam)"],
    status: "coming-soon",
    releaseLabel: "Q4 2026",
    accent: "red",
    featured: true,
    links: [
      {
        label: "Wishlist on Steam",
        href: "https://store.steampowered.com/app/4157200/Lavatro/",
        kind: "steam",
        note: "Get notified at launch",
        primary: true,
      },
      {
        label: "Lavatro on Itch.io",
        href: "https://stuck-pixel-studio.itch.io/lavatro",
        kind: "itch",
        note: "Follow the project",
      },
      {
        label: "Support us on Patreon",
        href: "https://www.patreon.com/c/stuckpixelstudio/membership",
        kind: "patreon",
        note: "Dev updates and early builds",
      },
    ],
  },
  {
    slug: "knock-time",
    title: "Knock Time",
    tagline: "A Game Boy Advance beat 'em up.",
    summary:
      "Knock Time is a beat 'em up for the Game Boy Advance: play as a boxer fighting through the chaotic streets of Venezuela to rescue your journalist brother.",
    description: [
      "Knock Time is a beat 'em up for the Game Boy Advance in which you play as a boxer on a mission through the chaotic streets of Venezuela to rescue your journalist brother.",
    ],
    image: "/games/knock-time.png",
    imageWidth: 1024,
    imageHeight: 1024,
    tag: "GBA",
    genres: ["Beat 'em up", "Action"],
    platforms: ["Game Boy Advance", "PC (Steam, coming soon)"],
    status: "released",
    releaseLabel: "Out now",
    accent: "amber",
    links: [
      {
        label: "Play on Itch.io",
        href: "https://stuck-pixel-studio.itch.io/knock-time",
        kind: "itch",
        primary: true,
      },
      {
        label: "Wishlist on Steam",
        href: "https://store.steampowered.com/app/5393460/Knock_Time/",
        kind: "steam",
        note: "Coming soon to PC",
      },
      {
        label: "Play on Newgrounds",
        href: "https://www.newgrounds.com/portal/view/1052492",
        kind: "newgrounds",
        note: "Play in your browser",
      },
    ],
  },
  {
    slug: "happy-dawn",
    title: "Happy Dawn",
    tagline: "Yes, a GBA game. In 2024.",
    summary:
      "Happy Dawn is a small Game Boy Advance game. Yes, as you just read, in 2024, a GBA game.",
    description: [
      "Happy Dawn is a small Game Boy Advance game. Yes, as you just read, in 2024, a GBA game.",
    ],
    image: "/games/happy-dawn.png",
    imageWidth: 315,
    imageHeight: 250,
    tag: "GBA",
    genres: ["Retro"],
    platforms: ["Game Boy Advance"],
    status: "released",
    releaseLabel: "2024",
    accent: "blue",
    links: [
      {
        label: "Play on Itch.io",
        href: "https://luife.itch.io/happy-dawn",
        kind: "itch",
        primary: true,
      },
    ],
  },
  {
    slug: "ghostle-gb",
    title: "Ghostle GB",
    tagline: "Ghosts. Puzzles. Game Boy.",
    summary: "Ghostle GB, the amazing game about ghosts and puzzles.",
    description: [
      "Ghostle GB, the amazing game about ghosts and puzzles.",
    ],
    image: "/games/ghostle.png",
    imageWidth: 315,
    imageHeight: 250,
    tag: "Puzzle",
    genres: ["Puzzle"],
    platforms: ["Game Boy", "Android", "Browser"],
    status: "released",
    releaseLabel: "Out now",
    accent: "green",
    links: [
      {
        label: "Play on Itch.io",
        href: "https://luife.itch.io/ghostle-gb",
        kind: "itch",
        primary: true,
      },
      {
        label: "Get it on Google Play",
        href: "https://play.google.com/store/apps/details?id=com.nabogames.ghostle",
        kind: "google-play",
        note: "Ghostle for Android",
      },
      {
        label: "Play on Newgrounds",
        href: "https://www.newgrounds.com/portal/view/995500",
        kind: "newgrounds",
        note: "Play in your browser",
      },
      {
        label: "Play on GX.games",
        href: "https://gx.games/games/npgd0o/ghostle/",
        kind: "gx-games",
        note: "Play in your browser",
      },
      {
        label: "Ghostle GBC on Patreon",
        href: "https://www.patreon.com/c/stuckpixelstudio",
        kind: "patreon",
        note: "The Game Boy Color version",
      },
    ],
  },
  {
    slug: "metal-slayer",
    title: "Metal Slayer",
    tagline: "Boss after boss after boss.",
    summary:
      "Metal Slayer is an exciting Boss Rush video game created for Boss Rush Jam 2025.",
    description: [
      "Metal Slayer is an exciting Boss Rush video game created for Boss Rush Jam 2025.",
    ],
    image: "/games/metal-slayer.png",
    imageWidth: 315,
    imageHeight: 250,
    tag: "Action",
    genres: ["Boss Rush", "Action"],
    platforms: ["Itch.io"],
    status: "jam",
    releaseLabel: "Boss Rush Jam 2025",
    accent: "purple",
    links: [
      {
        label: "Play on Itch.io",
        href: "https://luife.itch.io/metal-slayer",
        kind: "itch",
        primary: true,
      },
    ],
  },
];

export function getGame(slug: string) {
  return games.find((game) => game.slug === slug);
}

export const featuredGame = games.find((game) => game.featured)!;
export const catalogGames = games.filter((game) => !game.featured);
