import { motion } from "framer-motion";
import goldDivider from "@/assets/gold-divider.png";

const BlessingSection = () => {
  return (
    <section className="relative py-20 md:py-32 bg-emerald-deep overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gold/5 blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-2xl mx-auto text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" as const }}
          className="space-y-8"
        >
          <div>
            <p className="font-display text-gold text-xs tracking-[0.5em] uppercase mb-8">
              Blessings
            </p>
            <p className="font-display text-gold-light text-3xl md:text-4xl lg:text-5xl mb-4 tracking-wide">
              With Love & Joy
            </p>
            <p className="font-accent text-cream/70 text-base md:text-lg italic">
              We are honored to celebrate this blessed union
            </p>
          </div>

          <img src={goldDivider} alt="" className="w-32 md:w-44 mx-auto opacity-60" loading="lazy" width={1024} height={512} />

          {/* Dua */}
          <div>
            <p className="font-arabic text-gold-light text-lg md:text-xl lg:text-2xl mb-3">
              بَارَكَ ٱللَّٰهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
            </p>
            <p className="font-accent text-cream-muted/60 text-sm md:text-base italic max-w-md mx-auto">
              "May Allah bless you both, shower His blessings upon you, and unite you both in goodness"
            </p>
          </div>

          <img src={goldDivider} alt="" className="w-32 md:w-44 mx-auto opacity-60 rotate-180" loading="lazy" width={1024} height={512} />

          <div className="pt-8">
            <p className="font-accent text-cream-muted/40 text-xs tracking-[0.4em] uppercase">
              With Love & Blessings from Both Families
            </p>
            <div className="w-20 h-px bg-gold/20 mx-auto mt-6" />
            <p className="font-accent text-gold/30 text-[11px] mt-4 tracking-widest uppercase">
              Amina & Ibrahim · June 2025
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BlessingSection;
