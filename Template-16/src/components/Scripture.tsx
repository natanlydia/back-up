import { motion } from "framer-motion";
import cross from "@/assets/cross.png";

const verses = [
  { text: "Love is patient, love is kind. It always protects, always trusts, always hopes, always perseveres.", ref: "1 Corinthians 13:4,7" },
  { text: "I have found the one whom my soul loves.", ref: "Song of Solomon 3:4" },
  { text: "Above all, love each other deeply, because love covers a multitude of sins.", ref: "1 Peter 4:8" },
];

export function Scripture() {
  return (
    <section className="relative py-24 px-6 overflow-hidden">
      {/* Heavenly light rays */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "conic-gradient(from 90deg at 50% 0%, transparent 0deg, oklch(0.95 0.08 85 / 0.5) 10deg, transparent 20deg, transparent 40deg, oklch(0.95 0.08 85 / 0.4) 50deg, transparent 60deg, transparent 90deg, oklch(0.95 0.08 85 / 0.5) 100deg, transparent 110deg, transparent 250deg, oklch(0.95 0.08 85 / 0.4) 260deg, transparent 270deg, transparent 300deg, oklch(0.95 0.08 85 / 0.5) 310deg, transparent 320deg, transparent 360deg)",
        }}
      />

      <div className="relative mx-auto max-w-4xl text-center">
        <motion.img
          src={cross}
          alt="Glowing cross with floral vines"
          width={180}
          height={180}
          loading="lazy"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4 }}
          className="mx-auto w-32 md:w-44 mb-6 animate-float drop-shadow-[0_0_40px_rgba(255,215,140,0.6)]"
        />

        <p className="text-xs uppercase tracking-[0.4em] text-gold mb-3">By God's Grace</p>
        <h2 className="font-display text-5xl md:text-6xl text-gradient-royal mb-4">A Covenant Before the Lord</h2>
        <p className="font-display italic text-foreground/70 max-w-xl mx-auto mb-14">
          Two souls woven into one by the hand of the Father — a sacred promise sealed in faith, hope, and everlasting love.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {verses.map((v, i) => (
            <motion.blockquote
              key={v.ref}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.8 }}
              className="relative rounded-3xl bg-card/60 backdrop-blur-md p-7 ring-1 ring-gold/30 shadow-soft"
            >
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 font-script text-3xl text-gold leading-none bg-ivory px-3">✝</span>
              <p className="font-display italic text-foreground/85 leading-relaxed text-base mt-3">"{v.text}"</p>
              <footer className="mt-4 text-[10px] uppercase tracking-[0.3em] text-gold">— {v.ref}</footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
