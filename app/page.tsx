import About from "@/components/About";
import Contact from "@/components/Contact";
import Games from "@/components/Games";
import Hero from "@/components/Hero";
import PatreonSection from "@/components/PatreonSection";
import WishlistSection from "@/components/WishlistSection";

export default function Home() {
  return (
    <main id="main" className="flex-1">
      <Hero />
      <WishlistSection />
      <Games />
      <PatreonSection />
      <About />
      <Contact />
    </main>
  );
}
