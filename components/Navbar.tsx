"use client";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { catalogGames, featuredGame } from "@/lib/games";
import { navItems, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ChevronRight, ExternalLink, Heart, Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FaPatreon } from "react-icons/fa";

const steamLink = featuredGame.links.find((link) => link.kind === "steam");

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const solid = scrolled || !isHome;

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 transition-all duration-300",
        solid
          ? "border-b border-white/5 bg-black/90 backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/#home"
          className="flex items-center gap-3"
          aria-label="Stuck Pixel Studio — home"
        >
          <Image
            src="/icon.png"
            alt=""
            width={32}
            height={32}
            className="size-8"
            priority
          />
          <span className="font-mono text-lg font-bold text-white">
            Stuck Pixel Studio
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-4 py-2 font-mono text-sm text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <Button
            asChild
            size="sm"
            className="ml-2 h-9 rounded-sm bg-red-600 px-4 font-mono text-sm font-bold text-white shadow-[0_0_15px_rgba(239,68,68,0.35)] hover:bg-red-500"
          >
            <a
              href={siteConfig.patreonMembership}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaPatreon className="size-3.5" aria-hidden />
              Support us
            </a>
          </Button>
        </nav>

        <Button
          variant="ghost"
          size="icon"
          className="text-zinc-300 hover:bg-white/10 hover:text-white md:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
        >
          <Menu className="size-6" />
        </Button>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="right"
          showCloseButton={true}
          className="flex w-80 flex-col gap-0 overflow-y-auto border-l border-red-500/30 bg-black/95 px-0 py-0 backdrop-blur-md data-[side=right]:sm:max-w-xs"
        >
          <SheetTitle className="sr-only">Navigation menu</SheetTitle>

          <div className="flex h-16 shrink-0 items-center gap-3 border-b border-white/10 px-4">
            <Image
              src="/icon.png"
              alt=""
              width={32}
              height={32}
              className="size-8"
            />
            <span className="font-mono text-base font-bold text-white">
              Stuck Pixel Studio
            </span>
          </div>

          <nav aria-label="Mobile" className="flex flex-col gap-1 p-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-4 py-3 font-mono text-base text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-2 flex flex-col gap-4 px-4 pb-8">
            <div className="flex items-center gap-2">
              <span className="size-2 bg-red-500" />
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-red-400 uppercase">
                Featured
              </span>
              <span className="h-px flex-1 bg-white/10" />
            </div>

            <div className="overflow-hidden rounded-lg border border-red-500/40 bg-zinc-900 transition-all hover:border-red-500/80">
              <Link
                href={`/games/${featuredGame.slug}`}
                onClick={() => setOpen(false)}
                className="group relative block aspect-video overflow-hidden"
              >
                <Image
                  src={featuredGame.image}
                  alt={`${featuredGame.title} key art`}
                  fill
                  sizes="320px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <span className="absolute top-3 left-3 inline-block rounded-sm bg-red-500 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-white uppercase">
                  {featuredGame.tag}
                </span>
                <div className="absolute right-0 bottom-0 left-0 p-4">
                  <h3 className="font-mono text-2xl font-bold tracking-tight text-white drop-shadow-lg">
                    {featuredGame.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                    {featuredGame.tagline}
                  </p>
                </div>
              </Link>
              {steamLink && (
                <Button
                  asChild
                  className="h-12 w-full rounded-none bg-red-600 font-mono text-sm font-bold text-white hover:bg-red-500"
                >
                  <a
                    href={steamLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Heart className="size-4 animate-heartbeat fill-white" />
                    Wishlist on Steam
                    <ExternalLink className="size-3.5" />
                  </a>
                </Button>
              )}
            </div>

            <div className="flex items-center gap-2 pt-2">
              <span className="size-2 bg-zinc-500" />
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-zinc-400 uppercase">
                More Games
              </span>
              <span className="h-px flex-1 bg-white/10" />
            </div>

            <div className="flex flex-col gap-2">
              {catalogGames.map((game) => (
                <Link
                  key={game.slug}
                  href={`/games/${game.slug}`}
                  onClick={() => setOpen(false)}
                  className="group flex items-center gap-3 rounded-md border border-zinc-800 bg-zinc-900/50 p-2 transition-all hover:border-red-500/40 hover:bg-zinc-900"
                >
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-sm">
                    <Image
                      src={game.image}
                      alt=""
                      fill
                      sizes="48px"
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="truncate font-mono text-sm font-bold text-white">
                      {game.title}
                    </h4>
                    <span className="font-mono text-[10px] font-bold tracking-wider text-zinc-500 uppercase">
                      {game.tag}
                    </span>
                  </div>
                  <ChevronRight className="size-4 shrink-0 text-zinc-600 transition-colors group-hover:text-red-400" />
                </Link>
              ))}
            </div>

            <Button
              asChild
              variant="outline"
              className="mt-2 h-11 border-red-500/40 bg-transparent font-mono text-red-300 hover:bg-red-500/10 hover:text-red-200"
            >
              <a
                href={siteConfig.patreonMembership}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaPatreon className="size-4" aria-hidden />
                Support us on Patreon
              </a>
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
