import { motion } from "framer-motion";

const items = ["Hand-Cut", "Tilhar Atelier", "Bespoke", "Since 1962", "Composed by Hand", "Maison Kashmi"];

export function Marquee() {
  return (
    <div className="relative border-y border-border py-6 overflow-hidden">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 40, ease: "linear", repeat: Infinity }}
        className="flex gap-16 whitespace-nowrap"
      >
        {[...items, ...items, ...items, ...items].map((t, i) => (
          <span
            key={i}
            className="font-serif italic text-3xl md:text-5xl text-bone/80 flex items-center gap-16"
          >
            {t}
            <span className="text-gold text-2xl">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
