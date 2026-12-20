import PixelCorners from "@/components/PixelCorners";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { games, getGame, type Game, type GameLink } from "@/lib/games";
import { siteConfig, studioLinks } from "@/lib/site";
import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Gamepad2,
  Globe,
  Link2,
  Monitor,
  PlayCircle,
  Tag,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { IconType } from "react-icons";
import {
  FaGooglePlay,
  FaItchIo,
  FaPatreon,
  FaSteam,
} from "react-icons/fa";

// Only the games defined in lib/games.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return games.map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/games/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const game = getGame(slug);
  if (!game) return {};

  const title = `${game.title} — ${game.tagline.replace(/\.$/, "")}`;
  return {
    title,
    description: game.summary,
    alternates: { canonical: `/games/${game.slug}` },
    keywords: [
      game.title,
      ...game.genres,
      ...game.platforms,
      "indie game",
      "Stuck Pixel Studio",
    ],
    openGraph: {
      type: "website",
      title,
      description: game.summary,
      url: `/games/${game.slug}`,
      images: [
        {
          url: game.image,
          width: game.imageWidth,
          height: game.imageHeight,
          alt: `${game.title} key art`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: game.summary,
      images: [game.image],
    },
  };
}

const accents: Record<
  Game["accent"],
  { text: string; bg: string; border: string; glow: string; corner: string }
> = {
  red: {
    text: "text-red-400",
    bg: "bg-red-500",
    border: "border-red-500/50",
    glow: "shadow-[0_0_60px_rgba(239,68,68,0.25)]",
    corner: "bg-red-500",
  },
  blue: {
    text: "text-blue-400",
    bg: "bg-blue-500",
    border: "border-blue-500/50",
    glow: "shadow-[0_0_60px_rgba(59,130,246,0.25)]",
    corner: "bg-blue-500",
  },
  green: {
    text: "text-green-400",
    bg: "bg-green-500",
    border: "border-green-500/50",
    glow: "shadow-[0_0_60px_rgba(34,197,94,0.25)]",
    corner: "bg-green-500",
  },
  purple: {
    text: "text-purple-400",
    bg: "bg-purple-500",
    border: "border-purple-500/50",
    glow: "shadow-[0_0_60px_rgba(168,85,247,0.25)]",
    corner: "bg-purple-500",
  },
  amber: {
    text: "text-amber-400",
    bg: "bg-amber-500",
    border: "border-amber-500/50",
    glow: "shadow-[0_0_60px_rgba(245,158,11,0.25)]",
    corner: "bg-amber-500",
  },
};

const linkIcons: Record<GameLink["kind"], IconType | typeof Globe> = {
  steam: FaSteam,
  itch: FaItchIo,
  newgrounds: Gamepad2,
  "google-play": FaGooglePlay,
  "gx-games": Globe,
  patreon: FaPatreon,
  trailer: PlayCircle,
  website: Globe,
  other: Link2,
};

const statusLabel: Record<Game["status"], string> = {
  released: "Out now",
  "coming-soon": "Coming soon",
  jam: "Game jam",
};

function LinkButton({
  link,
  accent,
}: {
  link: GameLink;
  accent: (typeof accents)[Game["accent"]];
}) {
  const Icon = linkIcons[link.kind];
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative flex min-h-16 items-center gap-4 rounded-md border px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 focus-visible:ring-3 focus-visible:ring-white/50 focus-visible:outline-none active:translate-y-0",
        link.primary
          ? cn(
              "border-transparent text-white hover:brightness-110",
              accent.bg,
              accent.glow,
            )
          : "border-zinc-800 bg-zinc-900/80 text-white hover:border-zinc-600 hover:bg-zinc-800",
      )}
    >
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-sm",
          link.primary ? "bg-black/20" : "bg-zinc-800",
        )}
      >
        <Icon className="size-5" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-mono text-base font-bold">
          {link.label}
        </span>
        {link.note && (
          <span
            className={cn(
              "block text-xs",
              link.primary ? "text-white/80" : "text-zinc-400",
            )}
          >
            {link.note}
          </span>
        )}
      </span>
      <ArrowUpRight
        className="size-5 shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden
      />
    </a>
  );
}

function GameJsonLd({ game }: { game: Game }) {
  const url = `${siteConfig.url}/games/${game.slug}`;
  const data = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: game.title,
    description: game.summary,
    url,
    image: `${siteConfig.url}${game.image}`,
    genre: game.genres,
    gamePlatform: game.platforms,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: { "@type": "Organization", name: siteConfig.name },
    sameAs: game.links.map((link) => link.href),
  };
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Games",
        item: `${siteConfig.url}/#games`,
      },
      { "@type": "ListItem", position: 3, name: game.title, item: url },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify([data, breadcrumbs]).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default async function GamePage({
  params,
}: PageProps<"/games/[slug]">) {
  const { slug } = await params;
  const game = getGame(slug);
  if (!game) notFound();

  const accent = accents[game.accent];
  const otherGames = games.filter((g) => g.slug !== game.slug);
  const details = [
    { icon: Tag, label: "Genre", value: game.genres.join(" · ") },
    { icon: Monitor, label: "Platforms", value: game.platforms.join(" · ") },
    { icon: CalendarDays, label: "Release", value: game.releaseLabel },
    { icon: Gamepad2, label: "Developer", value: siteConfig.name },
  ];

  return (
    <main id="main" className="relative flex-1 overflow-hidden bg-black">
      <GameJsonLd game={game} />

      {/* Blurred key-art backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[42rem]">
        <Image
          src={game.image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-110 object-cover opacity-30 blur-2xl"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/80 to-black" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pt-28 pb-24 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-8">
          <Button
            asChild
            variant="ghost"
            className="-ml-3 font-mono text-zinc-400 hover:bg-white/5 hover:text-white"
          >
            <Link href="/#games">
              <ArrowLeft aria-hidden />
              All games
            </Link>
          </Button>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          {/* Cover */}
          <div className="relative">
            <div
              className={cn(
                "relative overflow-hidden rounded-lg border-2 bg-zinc-900",
                accent.border,
                accent.glow,
              )}
            >
              <PixelCorners color={accent.corner} size="size-3" />
              <div
                className="relative w-full"
                style={{ aspectRatio: `${game.imageWidth} / ${game.imageHeight}` }}
              >
                <Image
                  src={game.image}
                  alt={`${game.title} key art`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 600px, 100vw"
                  className={cn(
                    "object-cover",
                    game.imageWidth < 640 && "[image-rendering:pixelated]",
                  )}
                />
              </div>
            </div>
          </div>

          {/* Info + links (linktree) */}
          <div className="flex flex-col">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                className={cn(
                  "h-6 rounded-sm px-2.5 font-mono text-[11px] font-bold tracking-wider text-white uppercase",
                  accent.bg,
                )}
              >
                {game.tag}
              </Badge>
              <Badge
                variant="outline"
                className="h-6 rounded-sm border-zinc-700 px-2.5 font-mono text-[11px] tracking-wider text-zinc-300 uppercase"
              >
                <span
                  aria-hidden
                  className={cn(
                    "size-1.5",
                    game.status === "coming-soon"
                      ? "animate-pulse bg-amber-400"
                      : "bg-green-400",
                  )}
                />
                {statusLabel[game.status]}
              </Badge>
            </div>

            <h1 className="mt-5 font-mono text-5xl font-bold tracking-tight text-white sm:text-6xl">
              {game.title}
            </h1>
            <p className={cn("mt-3 font-mono text-lg", accent.text)}>
              {game.tagline}
            </p>
            <p className="mt-5 text-base leading-7 text-zinc-300">
              {game.summary}
            </p>

            <h2 className="mt-8 mb-3 flex items-center gap-2 font-mono text-xs font-bold tracking-[0.2em] text-zinc-500 uppercase">
              <span aria-hidden className={cn("size-2", accent.bg)} />
              Get the game
            </h2>
            <ul className="flex flex-col gap-3">
              {game.links.map((link) => (
                <li key={link.href + link.label}>
                  <LinkButton link={link} accent={accent} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* About + details */}
        <div className="mt-20 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <section aria-labelledby="about-game">
            <h2
              id="about-game"
              className="font-mono text-3xl font-bold tracking-tight text-white"
            >
              About <span className={accent.text}>{game.title}</span>
            </h2>
            <div className={cn("mt-4 h-1 w-16 rounded-full", accent.bg)} />
            <div className="mt-6 space-y-4 text-lg leading-8 text-zinc-300">
              {game.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {game.video && (
              <div className="relative mt-10 overflow-hidden rounded-lg border border-zinc-800">
                <PixelCorners color={accent.corner} />
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  poster={game.image}
                  aria-label={`${game.title} gameplay clip`}
                  className="aspect-video w-full object-cover"
                >
                  <source src={game.video} type="video/mp4" />
                </video>
              </div>
            )}
          </section>

          <aside className="flex flex-col gap-6">
            <div className="relative rounded-lg border border-zinc-800 bg-zinc-950/80 p-6">
              <PixelCorners color={accent.corner} />
              <h2 className="font-mono text-sm font-bold tracking-[0.2em] text-white uppercase">
                Game info
              </h2>
              <dl className="mt-5 space-y-4">
                {details.map((detail) => (
                  <div key={detail.label} className="flex items-start gap-3">
                    <detail.icon
                      className={cn("mt-0.5 size-4 shrink-0", accent.text)}
                      aria-hidden
                    />
                    <div>
                      <dt className="font-mono text-[11px] tracking-widest text-zinc-500 uppercase">
                        {detail.label}
                      </dt>
                      <dd className="text-sm text-zinc-200">{detail.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-lg border border-zinc-800 bg-zinc-950/80 p-6">
              <h2 className="font-mono text-sm font-bold tracking-[0.2em] text-white uppercase">
                Follow the studio
              </h2>
              <ul className="mt-5 grid grid-cols-2 gap-2">
                {studioLinks.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-md border border-zinc-800 bg-zinc-900/60 px-3 py-2.5 font-mono text-sm text-zinc-200 transition-colors hover:border-zinc-600 hover:text-white"
                    >
                      <social.icon className="size-4 text-zinc-400" aria-hidden />
                      <span className="truncate">
                        {social.name.replace(" (Formerly Twitter)", "")}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <Separator className="my-5 bg-zinc-800" />
              <a
                href={siteConfig.pressKit}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between font-mono text-sm text-zinc-400 transition-colors hover:text-white"
              >
                Press kit
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </div>
          </aside>
        </div>

        {/* More games */}
        <section aria-labelledby="more-games" className="mt-24">
          <h2
            id="more-games"
            className="font-mono text-2xl font-bold tracking-tight text-white"
          >
            More from <span className="text-red-500">Stuck Pixel</span>
          </h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {otherGames.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/games/${other.slug}`}
                  className="group block overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900/50 transition-all hover:-translate-y-1 hover:border-red-500/50"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={other.image}
                      alt={`${other.title} key art`}
                      fill
                      sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 p-4">
                    <div className="min-w-0">
                      <h3 className="truncate font-mono text-base font-bold text-white">
                        {other.title}
                      </h3>
                      <p className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                        {other.tag}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="size-4 shrink-0 text-zinc-600 transition-colors group-hover:text-red-400"
                      aria-hidden
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
