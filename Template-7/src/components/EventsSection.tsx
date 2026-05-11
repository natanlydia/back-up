import { motion } from "framer-motion";
import cornerOrnament from "@/assets/corner-ornament.png";

const EventCard = ({
  title,
  date,
  time,
  venue,
  address,
  delay = 0,
}: {
  title: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.8, ease: "easeOut" as const }}
    className="relative bg-emerald-surface border border-gold/20 rounded-lg p-8 md:p-12 ornamental-shadow overflow-hidden"
  >
    {/* Corner ornaments */}
    <img src={cornerOrnament} alt="" className="absolute top-0 left-0 w-20 md:w-28 opacity-30" loading="lazy" width={800} height={800} />
    <img src={cornerOrnament} alt="" className="absolute top-0 right-0 w-20 md:w-28 opacity-30 -scale-x-100" loading="lazy" width={800} height={800} />
    <img src={cornerOrnament} alt="" className="absolute bottom-0 left-0 w-20 md:w-28 opacity-30 -scale-y-100" loading="lazy" width={800} height={800} />
    <img src={cornerOrnament} alt="" className="absolute bottom-0 right-0 w-20 md:w-28 opacity-30 -scale-x-100 -scale-y-100" loading="lazy" width={800} height={800} />

    <div className="relative z-10 text-center">
      <p className="font-display text-gold text-sm md:text-base tracking-[0.4em] uppercase mb-6">
        {title}
      </p>
      <div className="w-16 h-px bg-gold/30 mx-auto mb-6" />
      <p className="font-body text-cream text-xl md:text-2xl mb-1">{date}</p>
      <p className="font-accent text-cream-muted text-base md:text-lg mb-6">{time}</p>
      <p className="font-display text-gold-light text-sm md:text-base tracking-wider mb-1">
        {venue}
      </p>
      <p className="font-accent text-cream-muted/70 text-sm">{address}</p>
    </div>
  </motion.div>
);

const EventsSection = () => {
  return (
    <section className="relative py-20 md:py-32 bg-emerald-light/30">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" as const }}
          className="text-center mb-16"
        >
          <p className="font-display text-gold text-xs md:text-sm tracking-[0.5em] uppercase mb-3">
            Celebration Details
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-cream tracking-wide">
            The Ceremonies
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          <EventCard
            title="The Nikah"
            date="Saturday, June 21, 2025"
            time="At Four O'Clock in the Afternoon"
            venue="The Grand Mosque"
            address="Bole Road, Addis Ababa, Ethiopia"
            delay={0}
          />
          <EventCard
            title="The Walima"
            date="Sunday, June 22, 2025"
            time="At Six O'Clock in the Evening"
            venue="The Grand Palace Hall"
            address="Bole Road, Addis Ababa, Ethiopia"
            delay={0.2}
          />
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
