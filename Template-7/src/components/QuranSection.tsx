import { motion } from "framer-motion";
import goldDivider from "@/assets/gold-divider.png";

const QuranSection = () => {
  return (
    <section className="relative py-20 md:py-32 bg-emerald-deep overflow-hidden">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C8A960' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-2xl mx-auto text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" as const }}
        >
          <img src={goldDivider} alt="" className="w-40 md:w-56 mx-auto mb-10 opacity-70" loading="lazy" width={1024} height={512} />

          <p className="font-arabic text-gold-light text-xl md:text-2xl lg:text-3xl leading-loose mb-6">
            وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
          </p>

          <p className="font-accent text-cream/80 text-base md:text-lg lg:text-xl italic leading-relaxed max-w-lg mx-auto mb-4">
            "And among His signs is that He created for you mates from among yourselves, that you may dwell in tranquility with them, and He has put love and mercy between your hearts."
          </p>

          <p className="font-accent text-gold/50 text-sm tracking-wider">— Ar-Rum 30:21</p>

          <img src={goldDivider} alt="" className="w-40 md:w-56 mx-auto mt-10 opacity-70 rotate-180" loading="lazy" width={1024} height={512} />
        </motion.div>
      </div>
    </section>
  );
};

export default QuranSection;
