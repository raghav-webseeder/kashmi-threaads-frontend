import atelier from "@/assets/atelier.jpg";
import { Reveal, Stagger, itemVariants } from "./Reveal";
import { motion } from "framer-motion";

const stats = [
  { k: "1962", v: "Tilhar Atelier Founded" },
  { k: "120+", v: "Hours per Sherwani" },
  { k: "06", v: "Master Karigars" },
  { k: "∞", v: "Stitches by Hand" },
];

export function Story() {
  return (
    <section className="relative py-32 md:py-48 px-6 md:px-16 border-t border-border">
      <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12 md:gap-20 items-center">
        <Reveal className="md:col-span-5 order-2 md:order-1 relative">
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src={atelier}
              alt="Master tailor at the Kashmi atelier"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-gold/20" />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden md:block bg-background border border-gold/30 p-6 max-w-[220px]">
            <p className="font-serif italic text-gold text-2xl leading-snug">
              "Time, threaded."
            </p>
          </div>
        </Reveal>

        <div className="md:col-span-7 order-1 md:order-2 space-y-10">
          <Reveal>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[11px] tracking-luxe text-gold">— 02</span>
              <span className="text-[11px] tracking-luxe uppercase text-muted-foreground">
                The Atelier
              </span>
            </div>
            <h2 className="font-serif text-4xl md:text-6xl leading-[1.05]">
              A heritage measured not in seasons,
              <br />
              <span className="italic gold-text">but in generations.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="hairline w-24" />
            <p className="mt-8 max-w-xl text-muted-foreground leading-loose">
              From a quiet workshop in Tilhar, three generations of karigars have
              translated the discipline of the needle into garments worn at the
              most considered moments of a man's life. We do not chase the season.
              We chase the silhouette.
            </p>
          </Reveal>

          <Stagger className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-border">
            {stats.map((s) => (
              <motion.div key={s.k} variants={itemVariants}>
                <div className="font-serif text-3xl md:text-4xl text-bone">{s.k}</div>
                <div className="mt-2 text-[10px] tracking-luxe uppercase text-muted-foreground">
                  {s.v}
                </div>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
