import { motion } from "framer-motion";
import ornamentalFrame from "@/assets/ornamental-frame.png";
import GoldDivider from "./GoldDivider";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.8, ease: "easeOut" as const },
  }),
};

const InvitationCard = () => {
  return (
    <div className="relative w-full max-w-lg mx-auto">
      {/* Ornamental frame background */}
      <div className="absolute inset-0 z-0">
        <img
          src={ornamentalFrame}
          alt=""
          className="w-full h-full object-cover rounded-lg"
          width={800}
          height={1200}
        />
      </div>

      {/* Content overlay */}
      <div className="relative z-10 flex flex-col items-center text-center px-8 py-16 md:px-14 md:py-20">
        {/* Bismillah */}
        <motion.p
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-arabic text-gold-light text-xl md:text-2xl mb-2 animate-shimmer"
        >
          بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </motion.p>

        <motion.p
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-accent text-cream-muted text-xs md:text-sm tracking-[0.3em] uppercase mb-8"
        >
          In the name of Allah, the Most Gracious, the Most Merciful
        </motion.p>

        <GoldDivider className="my-4" />

        {/* Invitation text */}
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-accent text-cream-muted text-sm md:text-base tracking-[0.2em] uppercase mb-6"
        >
          Together with their families
        </motion.p>

        {/* Bride name */}
        <motion.h2
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-display text-3xl md:text-5xl gold-text-gradient tracking-wider mb-2"
        >
          Amina
        </motion.h2>

        <motion.p
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-accent text-gold text-lg md:text-xl italic my-3"
        >
          &
        </motion.p>

        {/* Groom name */}
        <motion.h2
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-display text-3xl md:text-5xl gold-text-gradient tracking-wider mb-6"
        >
          Ibrahim
        </motion.h2>

        <GoldDivider className="my-4" />

        {/* Quranic verse */}
        <motion.div
          custom={6}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="my-6 max-w-xs"
        >
          <p className="font-arabic text-gold-light text-base md:text-lg leading-relaxed mb-2">
            وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا
          </p>
          <p className="font-accent text-cream-muted text-xs leading-relaxed italic">
            "And among His signs is that He created for you mates from among yourselves,
            that you may dwell in tranquility with them"
          </p>
          <p className="font-accent text-gold/60 text-[10px] mt-1">— Ar-Rum 30:21</p>
        </motion.div>

        <GoldDivider className="my-4" />

        {/* Event details */}
        <motion.div
          custom={7}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="space-y-5"
        >
          <div>
            <p className="font-display text-gold text-sm tracking-[0.3em] uppercase mb-1">
              The Nikah Ceremony
            </p>
            <p className="font-body text-cream text-base md:text-lg">
              Saturday, the Twenty-First of June
            </p>
            <p className="font-body text-cream text-base md:text-lg">
              Two Thousand and Twenty-Five
            </p>
            <p className="font-accent text-cream-muted text-sm mt-1">
              at Four O'Clock in the Afternoon
            </p>
          </div>

          <div>
            <p className="font-display text-gold text-sm tracking-[0.3em] uppercase mb-1">
              The Walima
            </p>
            <p className="font-body text-cream text-base md:text-lg">
              Sunday, the Twenty-Second of June
            </p>
            <p className="font-accent text-cream-muted text-sm mt-1">
              at Six O'Clock in the Evening
            </p>
          </div>

          <div className="pt-2">
            <p className="font-display text-gold text-xs tracking-[0.3em] uppercase mb-1">
              Venue
            </p>
            <p className="font-body text-cream text-base">
              The Grand Palace Hall
            </p>
            <p className="font-accent text-cream-muted text-sm">
              Bole Road, Addis Ababa, Ethiopia
            </p>
          </div>
        </motion.div>

        <GoldDivider className="my-6" />

        {/* Habeshan blessing */}
        <motion.div
          custom={8}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-2"
        >
          <p className="font-accent text-gold/80 text-xs tracking-[0.25em] uppercase">
            እንኳን ደስ አላችሁ
          </p>
          <p className="font-accent text-cream-muted text-[11px] mt-1 italic">
            Congratulations & Blessings
          </p>
        </motion.div>

        {/* Dua */}
        <motion.div
          custom={9}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-6"
        >
          <p className="font-arabic text-gold-light/70 text-sm">
            بَارَكَ ٱللَّٰهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا
          </p>
          <p className="font-accent text-cream-muted/60 text-[10px] mt-1 italic">
            May Allah bless you both and shower His blessings upon you
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default InvitationCard;
