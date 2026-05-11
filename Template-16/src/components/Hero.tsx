import { motion } from "framer-motion";
import heroCouple from "@/assets/hero-couple.jpg";
import floral from "@/assets/floral-corner.png";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-12 pb-24">
      {/* Heavenly glow */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-heaven" />

      {/* Floral corners */}
      <img src={floral} alt="" aria-hidden className="pointer-events-none absolute -top-20 -left-24 w-72 md:w-96 opacity-90 rotate-12" />
      <img src={floral} alt="" aria-hidden className="pointer-events-none absolute -bottom-24 -right-24 w-72 md:w-96 opacity-90 -rotate-12 scale-x-[-1]" />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        {/* Monogram with cross */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mx-auto mb-6 flex flex-col items-center"
        >
          <span className="text-3xl text-gradient-gold leading-none mb-2 drop-shadow-[0_0_20px_rgba(255,215,140,0.7)]">✝</span>
          <div className="flex h-24 w-24 items-center justify-center rounded-full border border-gold/60 bg-ivory/60 backdrop-blur-sm shadow-gold">
            <span className="font-script text-5xl text-gradient-gold leading-none pt-2">HH</span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1.2 }}
          className="text-xs uppercase tracking-[0.4em] text-primary/70 mb-4"
        >
          ✦  By God's grace, with our families' blessing  ✦
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="font-script text-7xl md:text-9xl text-gradient-royal leading-[0.9] mb-2"
        >
          Hasset
        </motion.h1>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mx-auto my-4 flex items-center justify-center gap-4"
        >
          <span className="h-px w-16 bg-gradient-gold" />
          <span className="font-display italic text-2xl text-gold">&</span>
          <span className="h-px w-16 bg-gradient-gold" />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="font-script text-7xl md:text-9xl text-gradient-royal leading-[0.9]"
        >
          Henok
        </motion.h1>

        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 1.2 }}
          className="mt-12 mx-auto max-w-3xl"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-elegant ring-1 ring-gold/40">
            <img
              src={heroCouple}
              alt="Hasset and Henok laughing together"
              width={1536}
              height={1536}
              className="w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ivory/40 via-transparent to-transparent" />
          </div>
        </motion.div>

        <motion.blockquote
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1.2 }}
          className="mt-12 max-w-2xl mx-auto"
        >
          <p className="font-display italic text-2xl md:text-3xl text-foreground/80 leading-relaxed">
            “Therefore what God has joined together,<br />let no one separate.”
          </p>
          <footer className="mt-3 text-sm tracking-[0.3em] uppercase text-gold">— Mark 10:9</footer>
        </motion.blockquote>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.9, duration: 1 }}
          className="mt-10 font-display text-xl text-primary/80"
        >
          humbly invite you to witness their holy matrimony<br />
          <span className="font-script text-3xl text-gradient-royal">before the Lord our God</span>
        </motion.p>
      </div>
    </section>
  );
}
