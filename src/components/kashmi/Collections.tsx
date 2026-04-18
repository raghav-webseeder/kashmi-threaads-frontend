import { motion } from "framer-motion";
import ethnic from "@/assets/ethnic.jpg";
import modern from "@/assets/modern.jpg";
import { Reveal } from "./Reveal";
import { ArrowUpRight } from "lucide-react";

export function Collections() {
  return (
    <section id="collections" className="relative py-32 md:py-48 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        <Reveal className="flex items-end justify-between mb-20 md:mb-28 gap-8 flex-wrap">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[11px] tracking-luxe text-gold">— 01</span>
              <span className="text-[11px] tracking-luxe uppercase text-muted-foreground">
                Featured Collections
              </span>
            </div>
            <h2 className="font-serif text-5xl md:text-7xl leading-[0.95] max-w-3xl">
              Two worlds, <span className="italic gold-text">one</span> philosophy.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground leading-relaxed">
            Each piece is conceived in our Tilhar atelier — an unhurried dialogue
            between heritage and the present.
          </p>
        </Reveal>

        <div className="grid grid-cols-12 gap-4 md:gap-8">
          <CollectionCard
            image={ethnic}
            number="N° 01"
            title="Ethnic Heritage"
            subtitle="Sherwanis · Bandhgalas · Achkans"
            className="col-span-12 md:col-span-7 md:row-span-2 aspect-[4/5] md:aspect-auto md:h-[680px] md:translate-y-0"
          />
          <CollectionCard
            image={modern}
            number="N° 02"
            title="Modern Essentials"
            subtitle="Tailoring · Outerwear · Suiting"
            className="col-span-12 md:col-span-5 aspect-[4/5] md:aspect-auto md:h-[420px] md:translate-y-16"
          />
          <Reveal
            delay={0.2}
            className="col-span-12 md:col-span-5 md:translate-y-24 self-end"
          >
            <div className="border-t border-border pt-8">
              <p className="text-xs tracking-luxe uppercase text-gold mb-4">— Bespoke</p>
              <p className="font-serif text-2xl md:text-3xl leading-snug text-bone">
                "A garment is not made. It is patiently composed."
              </p>
              <p className="mt-6 text-xs tracking-wider-2 uppercase text-muted-foreground">
                Mr. Kashmi · Master Cutter
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function CollectionCard({
  image,
  number,
  title,
  subtitle,
  className = "",
}: {
  image: string;
  number: string;
  title: string;
  subtitle: string;
  className?: string;
}) {
  return (
    <Reveal className={`group relative overflow-hidden ${className}`}>
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img src={image} alt={title} loading="lazy" className="h-full w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
      <div className="absolute inset-0 ring-1 ring-inset ring-border/40 group-hover:ring-gold/50 transition-all duration-700" />

      <div className="absolute top-6 left-6 text-[11px] tracking-luxe text-gold">{number}</div>

      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 flex items-end justify-between gap-6">
        <div>
          <h3 className="font-serif text-3xl md:text-5xl text-bone leading-tight">
            {title}
          </h3>
          <p className="mt-3 text-[11px] tracking-luxe uppercase text-muted-foreground">
            {subtitle}
          </p>
        </div>
        <div className="shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-full border border-gold/40 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-primary-foreground group-hover:rotate-45 transition-all duration-700">
          <ArrowUpRight size={18} />
        </div>
      </div>
    </Reveal>
  );
}
