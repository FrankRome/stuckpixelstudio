import { Button } from "@/components/ui/button";
import { Gamepad2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Game Over — Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main
      id="main"
      className="relative flex flex-1 items-center justify-center overflow-hidden bg-black px-4 py-40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.15) 2px, rgba(255,255,255,0.15) 4px)",
        }}
      />
      <div className="relative text-center">
        <p className="font-mono text-sm tracking-[0.3em] text-red-400 uppercase">
          Error 404
        </p>
        <h1 className="mt-4 font-mono text-6xl font-bold tracking-tight text-white drop-shadow-[0_0_30px_rgba(239,68,68,0.5)] sm:text-8xl">
          GAME OVER
        </h1>
        <p className="mt-6 text-lg text-zinc-400">
          This pixel got stuck somewhere else. The page you&apos;re looking for
          doesn&apos;t exist.
        </p>
        <p className="mt-2 animate-pulse font-mono text-sm text-zinc-500">
          Continue? 9…
        </p>
        <Button
          asChild
          size="lg"
          className="mt-10 h-12 bg-red-600 px-8 font-mono text-base font-bold text-white shadow-[0_0_20px_rgba(239,68,68,0.4)] hover:bg-red-500"
        >
          <Link href="/">
            <Gamepad2 aria-hidden />
            Press start
          </Link>
        </Button>
      </div>
    </main>
  );
}
