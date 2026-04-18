import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import hero from "@/assets/hero.jpg";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden vignette grain">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={hero}
          alt="Model wearing Kashmi Threads sherwani"
          className="h-full w-full object-cover object-[center_20%] opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/20 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/30" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 h-full flex flex-col justify-end pb-24 md:pb-32 px-6 md:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.6 }}
          className="flex items-center gap-4 mb-8"
        >
          <span className="block w-12 h-px bg-gold" />
          <span className="text-[11px] tracking-luxe uppercase text-gold">
            Maison Kashmi · Est. Tilhar
          </span>
        </motion.div>

        <h1 className="font-serif text-bone text-[14vw] md:text-[7.5vw] leading-[0.95] max-w-6xl">
          {"The Art of".split(" ").map((w, i) => (
            <motion.span
              key={i}
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 1.2, ease, delay: 0.4 + i * 0.12 }}
              className="inline-block mr-[0.25em] overflow-hidden"
            >
              <span className="inline-block">{w}</span>
            </motion.span>
          ))}
          <br />
          <motion.span
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 1.2, ease, delay: 0.8 }}
            className="inline-block italic gold-text font-light"
          >
            Sartorial
          </motion.span>{" "}
          <motion.span
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 1.2, ease, delay: 0.95 }}
            className="inline-block"
          >
            Excellence.
          </motion.span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 1.4 }}
          className="mt-10 grid md:grid-cols-2 gap-10 items-end"
        >
          <p className="max-w-md text-muted-foreground text-sm md:text-base leading-relaxed">
            Where the patient hand of the Tilhar atelier meets the quiet confidence
            of the modern man. Garments composed, never assembled.
          </p>
          <div className="flex md:justify-end gap-4">
            <a
              href="#collections"
              className="group inline-flex items-center gap-3 border border-gold/60 hover:border-gold px-7 py-4 text-[11px] tracking-luxe uppercase text-bone hover:bg-gold hover:text-primary-foreground transition-all duration-500"
            >
              Explore Collections
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] tracking-luxe text-muted-foreground"
      >
        SCROLL ↓
      </motion.div>
    </section>
  );
}
