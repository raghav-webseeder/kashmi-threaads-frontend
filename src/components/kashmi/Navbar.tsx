import { motion } from "framer-motion";
import { Menu, Search, ShoppingBag } from "lucide-react";

const links = ["Collections", "The Atelier", "Lookbook", "Contact"];

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className="glass fixed top-0 left-0 right-0 z-50"
    >
      <nav className="grid grid-cols-3 items-center px-6 md:px-12 h-16 md:h-20">
        <div className="flex items-center gap-6">
          <button aria-label="Menu" className="md:hidden text-bone hover:text-gold transition">
            <Menu size={18} />
          </button>
          <ul className="hidden md:flex items-center gap-8 text-[11px] tracking-luxe uppercase text-muted-foreground">
            {links.slice(0, 2).map((l) => (
              <li key={l}>
                <a href="#" className="hover:text-gold transition-colors duration-500">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <a href="/" className="justify-self-center group">
          <div className="font-serif text-xl md:text-2xl tracking-[0.25em] text-bone">
            KASHMI
          </div>
          <div className="text-[9px] tracking-luxe text-gold text-center -mt-0.5">
            — THREADS —
          </div>
        </a>

        <div className="flex items-center justify-end gap-6">
          <ul className="hidden md:flex items-center gap-8 text-[11px] tracking-luxe uppercase text-muted-foreground">
            {links.slice(2).map((l) => (
              <li key={l}>
                <a href="#" className="hover:text-gold transition-colors duration-500">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </motion.header>
  );
}
