import { Reveal } from "./Reveal";
import { ArrowRight, Instagram, Facebook, Youtube } from "lucide-react";
import { useState } from "react";

export function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="relative border-t border-border">
      <section className="px-6 md:px-16 py-32 md:py-44 max-w-7xl mx-auto">
        <Reveal className="max-w-4xl">
          <div className="text-[11px] tracking-luxe text-gold mb-8">— 04 · INVITATION</div>
          <h2 className="font-serif text-5xl md:text-8xl leading-[0.95]">
            Join the
            <br />
            <span className="italic gold-text">Inner Circle.</span>
          </h2>
          <p className="mt-10 max-w-lg text-muted-foreground leading-relaxed">
            Private viewings, atelier letters, and first access to seasonal
            archives — delivered with the discretion of a hand-written note.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setEmail("");
            }}
            className="mt-12 flex items-center border-b border-border focus-within:border-gold transition-colors duration-500 max-w-xl"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@address.com"
              className="flex-1 bg-transparent py-5 text-bone placeholder:text-muted-foreground/60 outline-none text-sm tracking-wider-2"
            />
            <button
              type="submit"
              className="group flex items-center gap-3 text-[11px] tracking-luxe uppercase text-gold hover:text-bone transition py-5"
            >
              Subscribe
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
          </form>
        </Reveal>
      </section>

      <div className="border-t border-border px-6 md:px-16 py-12 max-w-7xl mx-auto grid md:grid-cols-4 gap-10 text-sm">
        <div>
          <div className="font-serif text-2xl tracking-[0.2em] text-bone">KASHMI</div>
          <div className="text-[9px] tracking-luxe text-gold mt-1">— THREADS —</div>
          <p className="mt-6 text-xs text-muted-foreground leading-relaxed max-w-[220px]">
            Maison Kashmi, Tilhar Atelier.
            <br />
            Composed by hand, since 1962.
          </p>
        </div>

        {[
          { h: "Maison", l: ["The Atelier", "Heritage", "Karigars", "Press"] },
          { h: "Collections", l: ["Ethnic Heritage", "Modern Essentials", "Bespoke", "Archive"] },
          { h: "Care", l: ["Contact", "Appointments", "Shipping", "Returns"] },
        ].map((col) => (
          <div key={col.h}>
            <div className="text-[10px] tracking-luxe uppercase text-gold mb-5">
              {col.h}
            </div>
            <ul className="space-y-3 text-muted-foreground">
              {col.l.map((i) => (
                <li key={i}>
                  <a href="#" className="hover:text-bone transition-colors duration-500 text-xs tracking-wider-2 uppercase">
                    {i}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-border px-6 md:px-16 py-8 max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-[10px] tracking-luxe uppercase text-muted-foreground">
        <span>© {new Date().getFullYear()} Kashmi Threads · All Rights Reserved</span>
        <div className="flex items-center gap-5 text-bone">
          <a href="#" aria-label="Instagram" className="hover:text-gold transition">
            <Instagram size={15} />
          </a>
          <a href="#" aria-label="Facebook" className="hover:text-gold transition">
            <Facebook size={15} />
          </a>
          <a href="#" aria-label="Youtube" className="hover:text-gold transition">
            <Youtube size={15} />
          </a>
        </div>
        <span>Tilhar · Shahjahanpur · Bareilly</span>
      </div>
    </footer>
  );
}
