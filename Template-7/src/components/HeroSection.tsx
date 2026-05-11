import { motion } from "framer-motion";
import weddingHero from "@/assets/wedding-hero.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={weddingHero}
          alt="Wedding celebration"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-emerald-deep/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 py-20 max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" as const }}
          className="font-arabic text-gold-light text-2xl md:text-3xl lg:text-4xl mb-3 animate-shimmer"
        >
          بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" as const }}
          className="font-accent text-cream-muted text-xs md:text-sm tracking-[0.3em] uppercase mb-10"
        >
          In the name of Allah, the Most Gracious, the Most Merciful
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" as const }}
          className="font-accent text-cream/80 text-sm md:text-base tracking-[0.25em] uppercase mb-6"
        >
          Together with their families
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 1, ease: "easeOut" as const }}
          className="font-display text-5xl md:text-7xl lg:text-8xl gold-text-gradient tracking-wider mb-4"
        >
          Amina
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.6, ease: "easeOut" as const }}
          className="font-accent text-gold text-2xl md:text-3xl italic my-2"
        >
          &
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 1, ease: "easeOut" as const }}
          className="font-display text-5xl md:text-7xl lg:text-8xl gold-text-gradient tracking-wider mb-10"
        >
          Ibrahim
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8, ease: "easeOut" as const }}
          className="flex flex-col items-center gap-2"
        >
          <div className="w-24 h-px bg-gold/40" />
          <p className="font-body text-cream text-lg md:text-xl tracking-wide">
            Saturday, June 21, 2025
          </p>
          <p className="font-accent text-cream-muted text-sm tracking-wide">
            Addis Ababa, Ethiopia
          </p>
          <div className="w-24 h-px bg-gold/40 mt-1" />
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.8, duration: 1 }}
          className="mt-16 animate-float"
        >
          <div className="w-6 h-10 rounded-full border-2 border-gold/40 mx-auto flex items-start justify-center pt-2">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 rounded-full bg-gold/60"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
