import { Badge } from "@/components/ui/badge";
import { catalogGames } from "@/lib/games";
import { ArrowRight, Gamepad2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Games() {
  return (
    <section
      id="games"
      aria-labelledby="games-heading"
      className="relative bg-zinc-950 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1.5">
            <Gamepad2 className="size-4 text-red-400" aria-hidden />
            <span className="font-mono text-xs font-bold tracking-[0.2em] text-red-400 uppercase">
              Our Catalog
            </span>
          </div>
          <h2
            id="games-heading"
            className="font-mono text-4xl font-bold tracking-tight text-white sm:text-5xl"
          >
            Our <span className="text-red-500">Games</span>
          </h2>
          <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-red-500" />
          <p className="mt-6 text-lg text-zinc-300">
            Experimental games that break rules and expectations
          </p>
        </div>

        <ul className="mx-auto mt-16 grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {catalogGames.map((game) => (
            <li key={game.slug}>
              <Link
                href={`/games/${game.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 transition-all duration-300 hover:-translate-y-1 hover:border-red-500/50 hover:bg-zinc-900 focus-visible:ring-3 focus-visible:ring-red-500/60 focus-visible:outline-none"
              >
                <div className="relative aspect-5/4 overflow-hidden">
                  <Image
                    src={game.image}
                    alt={`${game.title} key art`}
                    fill
                    sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent opacity-60" />
                  <Badge className="absolute top-4 left-4 h-6 rounded-sm bg-red-500 px-2.5 font-mono text-xs font-bold text-white uppercase">
                    {game.tag}
                  </Badge>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-mono text-xl font-bold text-white">
                    {game.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs tracking-wider text-zinc-500 uppercase">
                    {game.releaseLabel}
                  </p>
                  <p className="mt-3 line-clamp-4 text-sm leading-6 text-zinc-400">
                    {game.summary}
                  </p>
                  <span className="mt-auto flex items-center gap-2 pt-6 font-mono text-sm font-bold text-red-400 transition-colors group-hover:text-red-300">
                    View game
                    <ArrowRight
                      className="size-4 transition-transform group-hover:translate-x-1"
                      aria-hidden
                    />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
