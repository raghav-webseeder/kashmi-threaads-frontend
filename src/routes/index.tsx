import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/kashmi/Navbar";
import { Hero } from "@/components/kashmi/Hero";
import { Collections } from "@/components/kashmi/Collections";
import { Story } from "@/components/kashmi/Story";
import { Lookbook } from "@/components/kashmi/Lookbook";
import { Footer } from "@/components/kashmi/Footer";
import { Marquee } from "@/components/kashmi/Marquee";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Kashmi Threads — The Art of Sartorial Excellence" },
      {
        name: "description",
        content:
          "Maison Kashmi · A boutique menswear house from the Tilhar atelier. Hand-composed sherwanis, bandhgalas and modern tailoring.",
      },
      { property: "og:title", content: "Kashmi Threads — Sartorial Excellence" },
      {
        property: "og:description",
        content: "Hand-composed menswear from the Tilhar atelier. Since 1962.",
      },
    ],
  }),
});

function Index() {
  return (
    <main className="bg-background text-foreground">
      <Navbar />
      <Hero />
      <Collections />
      <Marquee />
      <Story />
      <Lookbook />
      <Footer />
    </main>
  );
}
