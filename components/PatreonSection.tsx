import PixelCorners from "@/components/PixelCorners";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { patreonPerks, patreonTiers, type PatreonTier } from "@/lib/patreon";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Check, ExternalLink, Plus, Skull, Sparkles } from "lucide-react";
import Image from "next/image";
import { FaPatreon } from "react-icons/fa";

type TierStyle = {
  border: string;
  text: string;
  check: string;
  corner: string;
  button: string;
};

const tierStyles: Record<PatreonTier["color"], TierStyle> = {
  bronze: {
    border: "border-orange-800/60 hover:border-orange-600/80",
    text: "text-orange-400",
    check: "text-orange-400",
    corner: "bg-orange-700",
    button:
      "border border-orange-700/60 bg-orange-950/40 text-orange-100 hover:bg-orange-900/50",
  },
  silver: {
    border:
      "border-zinc-300/70 shadow-[0_0_40px_rgba(228,228,231,0.15)] hover:border-zinc-200",
    text: "text-zinc-200",
    check: "text-zinc-200",
    corner: "bg-zinc-300",
    button:
      "bg-zinc-100 text-zinc-950 shadow-[0_0_25px_rgba(228,228,231,0.25)] hover:bg-white",
  },
  gold: {
    border: "border-yellow-500/50 hover:border-yellow-400/80",
    text: "text-yellow-400",
    check: "text-yellow-400",
    corner: "bg-yellow-500",
    button:
      "border border-yellow-500/60 bg-yellow-500/10 text-yellow-100 hover:bg-yellow-500/20",
  },
  dead: {
    border:
      "border-red-500/70 shadow-[0_0_40px_rgba(239,68,68,0.2)] hover:border-red-400",
    text: "text-red-400",
    check: "text-red-400",
    corner: "bg-red-500",
    button:
      "bg-red-600 text-white shadow-[0_0_25px_rgba(239,68,68,0.35)] hover:bg-red-500 hover:shadow-[0_0_40px_rgba(239,68,68,0.5)]",
  },
};

function TierCard({ tier }: { tier: PatreonTier }) {
  const s = tierStyles[tier.color];
  return (
    <Card
      className={cn(
        "relative gap-0 overflow-visible rounded-lg border bg-zinc-900/70 py-0 ring-0 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1",
        s.border,
        tier.highlighted && "xl:-my-4",
      )}
    >
      <PixelCorners color={s.corner} />
      {tier.highlighted && (
        <Badge className="absolute -top-3 left-1/2 z-10 h-6 -translate-x-1/2 rounded-sm bg-red-500 px-3 font-mono text-[11px] font-bold tracking-wider text-white uppercase">
          <Sparkles data-icon="inline-start" />
          Recommended
        </Badge>
      )}
      {tier.limit && (
        <Badge className="absolute -top-3 left-1/2 z-10 h-6 -translate-x-1/2 rounded-sm border border-red-500 bg-black px-3 font-mono text-[11px] font-bold tracking-wider text-red-400 uppercase">
          <Skull data-icon="inline-start" />
          {tier.limit}
        </Badge>
      )}

      <div className="relative aspect-[400/174] overflow-hidden rounded-t-lg">
        <Image
          src={tier.image}
          alt={`${tier.name} badge`}
          fill
          unoptimized
          sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, 100vw"
          className="object-cover [image-rendering:pixelated]"
        />
      </div>

      <CardHeader className="px-6 pt-6">
        <CardTitle
          className={cn(
            "font-mono text-sm font-bold tracking-[0.2em] uppercase",
            s.text,
          )}
        >
          {tier.name}
        </CardTitle>
        <div className="mt-4 flex items-baseline gap-1">
          <span className="font-mono text-4xl font-bold text-white">
            {tier.price}
          </span>
          {tier.period && (
            <span className="font-mono text-sm text-zinc-500">
              {tier.period}
            </span>
          )}
        </div>
        <CardDescription className="mt-2 text-sm leading-6 text-zinc-400">
          {tier.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1 px-6 py-6">
        <ul className="space-y-3">
          {tier.includes && (
            <li className="flex gap-3 text-sm text-zinc-400">
              <Plus
                className={cn("mt-0.5 size-4 shrink-0", s.check)}
                strokeWidth={3}
                aria-hidden
              />
              Everything in {tier.includes}
            </li>
          )}
          {tier.perks.map((perk) => (
            <li key={perk} className="flex gap-3 text-sm text-zinc-200">
              <Check
                className={cn("mt-0.5 size-4 shrink-0", s.check)}
                strokeWidth={3}
                aria-hidden
              />
              {perk}
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="border-t-0 bg-transparent px-6 pb-8">
        <Button
          asChild
          size="lg"
          className={cn("h-12 w-full font-mono text-sm font-bold", s.button)}
        >
          <a href={tier.href} target="_blank" rel="noopener noreferrer">
            <FaPatreon className="size-4" aria-hidden />
            {tier.cta}
            <ExternalLink className="size-3.5 opacity-70" aria-hidden />
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}

export default function PatreonSection() {
  return (
    <section
      id="patreon"
      aria-labelledby="patreon-heading"
      className="relative overflow-hidden bg-black py-24 sm:py-32"
    >
      {/* Pixel grid backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ef4444 1px, transparent 1px), linear-gradient(to bottom, #ef4444 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-red-500/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1.5">
            <FaPatreon className="size-3.5 text-red-400" aria-hidden />
            <span className="font-mono text-xs font-bold tracking-[0.2em] text-red-400 uppercase">
              Insert coin to continue
            </span>
          </div>
          <h2
            id="patreon-heading"
            className="font-mono text-4xl font-bold tracking-tight text-white sm:text-5xl"
          >
            Join the <span className="text-red-500">Party</span>
          </h2>
          <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-red-500" />
          <p className="mt-6 text-lg text-zinc-300">
            Our Patreon is where our games are born. Members play every new
            release first — before it hits Steam or itch.io — and help three
            Latin American devs keep making weird games.
          </p>
        </div>

        <dl className="mx-auto mt-12 grid max-w-3xl grid-cols-3 gap-4">
          {patreonPerks.map((perk) => (
            <div
              key={perk.label}
              className="rounded-md border border-zinc-800 bg-zinc-950/80 px-3 py-4 text-center"
            >
              <dt className="sr-only">{perk.label}</dt>
              <dd className="font-mono text-xl font-bold text-white sm:text-2xl">
                {perk.value}
              </dd>
              <dd className="mt-1 font-mono text-[10px] tracking-widest text-zinc-500 uppercase sm:text-xs">
                {perk.label}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mx-auto mt-16 grid max-w-7xl items-stretch gap-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
          {patreonTiers.map((tier) => (
            <TierCard key={tier.name} tier={tier} />
          ))}
        </div>

        <p className="mt-12 text-center font-mono text-sm text-zinc-500">
          Not ready to pledge? You can also follow us for free.{" "}
          <a
            href={siteConfig.patreonMembership}
            target="_blank"
            rel="noopener noreferrer"
            className="text-red-400 underline decoration-red-500/40 underline-offset-4 transition-colors hover:text-red-300"
          >
            Join for free on Patreon
          </a>
        </p>
      </div>
    </section>
  );
}
