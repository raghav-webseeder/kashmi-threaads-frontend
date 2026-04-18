import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import look1 from "@/assets/look1.jpg";
import look2 from "@/assets/look2.jpg";
import look3 from "@/assets/look3.jpg";
import look4 from "@/assets/look4.jpg";
import { Plus } from "lucide-react";

const looks = [
  { img: look1, name: "The Ivory Bandhgala", code: "KT—001", price: "€ 2,400" },
  { img: look2, name: "Emerald Velvet Kurta", code: "KT—014", price: "€ 1,860" },
  { img: look3, name: "Onyx Pearl Closure", code: "KT—022", price: "€ 980" },
  { img: look4, name: "Charcoal Nehru Set", code: "KT—037", price: "€ 2,150" },
  { img: look1, name: "Bone Silk Sherwani", code: "KT—045", price: "€ 3,200" },
];

export function Lookbook() {
  return (
    <section className="relative py-32 md:py-48 border-t border-border overflow-hidden">
      <div className="px-6 md:px-16 max-w-7xl mx-auto">
        <Reveal className="flex items-end justify-between mb-16 gap-8 flex-wrap">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[11px] tracking-luxe text-gold">— 03</span>
              <span className="text-[11px] tracking-luxe uppercase text-muted-foreground">
                The Lookbook
              </span>
            </div>
            <h2 className="font-serif text-5xl md:text-7xl leading-[0.95]">
              Autumn <span className="italic gold-text">'25</span>
            </h2>
          </div>
          <p className="text-[11px] tracking-luxe uppercase text-muted-foreground">
            Drag → to explore
          </p>
        </Reveal>
      </div>

      <Reveal className="relative">
        <div className="flex gap-6 md:gap-10 overflow-x-auto no-scrollbar px-6 md:px-16 pb-8 snap-x snap-mandatory">
          {looks.map((l, i) => (
            <motion.article
              key={i}
              whileHover="hover"
              initial="rest"
              animate="rest"
              className="group relative shrink-0 w-[78vw] sm:w-[55vw] md:w-[34vw] lg:w-[28vw] snap-start"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <motion.img
                  variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  src={l.img}
                  alt={l.name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <motion.div
                  variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 bg-background/40"
                />
                <motion.div
                  variants={{
                    rest: { opacity: 0, scale: 0.8 },
                    hover: { opacity: 1, scale: 1 },
                  }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="w-16 h-16 rounded-full border border-gold flex items-center justify-center text-gold bg-background/40 backdrop-blur-sm">
                    <Plus size={20} />
                  </div>
                </motion.div>
                <div className="absolute top-4 left-4 text-[10px] tracking-luxe text-gold">
                  {l.code}
                </div>
              </div>
              <div className="mt-5 flex items-baseline justify-between">
                <h3 className="font-serif text-xl text-bone">{l.name}</h3>
                <span className="text-[11px] tracking-wider-2 text-gold">{l.price}</span>
              </div>
              <div className="mt-2 hairline w-0 group-hover:w-full transition-all duration-700" />
            </motion.article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
