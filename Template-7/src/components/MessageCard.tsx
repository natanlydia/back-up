import { motion } from "framer-motion";
import cornerOrnament from "@/assets/corner-ornament.png";
import goldDivider from "@/assets/gold-divider.png";

const MessageCard = () => {
  return (
    <section className="relative py-20 md:py-32 bg-emerald-light/30">
      <div className="max-w-2xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" as const }}
          className="relative bg-emerald-surface border border-gold/20 rounded-lg p-10 md:p-16 ornamental-shadow overflow-hidden"
        >
          {/* Corner ornaments */}
          <img src={cornerOrnament} alt="" className="absolute top-0 left-0 w-20 md:w-28 opacity-30" loading="lazy" width={800} height={800} />
          <img src={cornerOrnament} alt="" className="absolute top-0 right-0 w-20 md:w-28 opacity-30 -scale-x-100" loading="lazy" width={800} height={800} />
          <img src={cornerOrnament} alt="" className="absolute bottom-0 left-0 w-20 md:w-28 opacity-30 -scale-y-100" loading="lazy" width={800} height={800} />
          <img src={cornerOrnament} alt="" className="absolute bottom-0 right-0 w-20 md:w-28 opacity-30 -scale-x-100 -scale-y-100" loading="lazy" width={800} height={800} />

          <div className="relative z-10 text-center">
            <p className="font-display text-gold text-xs md:text-sm tracking-[0.5em] uppercase mb-6">
              A Personal Note
            </p>

            <img src={goldDivider} alt="" className="w-28 md:w-36 mx-auto mb-8 opacity-60" loading="lazy" width={1024} height={512} />

            <p className="font-accent text-cream/80 text-lg md:text-xl lg:text-2xl italic leading-relaxed mb-6">
              "We are truly blessed to have you in our lives. Your presence on our special day
              means the world to us. Together, with the grace of Allah, we begin this beautiful
              journey, and we would be honored to have you witness our union."
            </p>

            <img src={goldDivider} alt="" className="w-28 md:w-36 mx-auto mt-8 mb-6 opacity-60 rotate-180" loading="lazy" width={1024} height={512} />

            <p className="font-body text-cream-muted text-base md:text-lg">
              With heartfelt gratitude,
            </p>
            <p className="font-display text-gold-light text-lg md:text-xl tracking-wider mt-2">
              Amina & Ibrahim
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MessageCard;
