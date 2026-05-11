import { motion } from "framer-motion";
import { MapPin, Navigation, Clock } from "lucide-react";
import cornerOrnament from "@/assets/corner-ornament.png";
import goldDivider from "@/assets/gold-divider.png";

const DirectionsSection = () => {
  const googleMapsUrl = "https://www.google.com/maps/search/?api=1&query=The+Grand+Palace+Hall+Bole+Road+Addis+Ababa+Ethiopia";

  return (
    <section className="relative py-20 md:py-32 bg-emerald-light/30">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" as const }}
          className="text-center mb-16"
        >
          <p className="font-display text-gold text-xs md:text-sm tracking-[0.5em] uppercase mb-3">
            Finding Your Way
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-cream tracking-wide">
            Venue Directions
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" as const }}
          className="relative bg-emerald-surface border border-gold/20 rounded-lg p-8 md:p-14 ornamental-shadow overflow-hidden"
        >
          <img src={cornerOrnament} alt="" className="absolute top-0 left-0 w-20 md:w-28 opacity-30" loading="lazy" width={800} height={800} />
          <img src={cornerOrnament} alt="" className="absolute top-0 right-0 w-20 md:w-28 opacity-30 -scale-x-100" loading="lazy" width={800} height={800} />
          <img src={cornerOrnament} alt="" className="absolute bottom-0 left-0 w-20 md:w-28 opacity-30 -scale-y-100" loading="lazy" width={800} height={800} />
          <img src={cornerOrnament} alt="" className="absolute bottom-0 right-0 w-20 md:w-28 opacity-30 -scale-x-100 -scale-y-100" loading="lazy" width={800} height={800} />

          <div className="relative z-10">
            {/* Venue name */}
            <div className="text-center mb-10">
              <p className="font-display text-gold text-sm md:text-base tracking-[0.4em] uppercase mb-2">
                The Grand Palace Hall
              </p>
              <p className="font-accent text-cream-muted text-base">
                Bole Road, Addis Ababa, Ethiopia
              </p>
            </div>

            <img src={goldDivider} alt="" className="w-28 md:w-36 mx-auto mb-10 opacity-50" loading="lazy" width={1024} height={512} />

            {/* Directions grid */}
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center mx-auto">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <p className="font-display text-gold text-xs tracking-[0.3em] uppercase">
                  From Airport
                </p>
                <p className="font-accent text-cream/70 text-sm leading-relaxed">
                  15 minutes drive from Bole International Airport. Head south on Bole Road towards Meskel Square.
                </p>
              </div>

              <div className="space-y-3">
                <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center mx-auto">
                  <Navigation className="w-5 h-5 text-gold" />
                </div>
                <p className="font-display text-gold text-xs tracking-[0.3em] uppercase">
                  Landmarks
                </p>
                <p className="font-accent text-cream/70 text-sm leading-relaxed">
                  Located near Edna Mall. The venue is on the right side, marked with a golden entrance gate.
                </p>
              </div>

              <div className="space-y-3">
                <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center mx-auto">
                  <Clock className="w-5 h-5 text-gold" />
                </div>
                <p className="font-display text-gold text-xs tracking-[0.3em] uppercase">
                  Parking
                </p>
                <p className="font-accent text-cream/70 text-sm leading-relaxed">
                  Complimentary valet parking is available. Please arrive 30 minutes early for the Nikah ceremony.
                </p>
              </div>
            </div>

            <img src={goldDivider} alt="" className="w-28 md:w-36 mx-auto my-10 opacity-50 rotate-180" loading="lazy" width={1024} height={512} />

            {/* Google Maps button */}
            <div className="text-center">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-3 border border-gold/40 rounded-md bg-gold/10 hover:bg-gold/20 transition-colors duration-300"
              >
                <MapPin className="w-4 h-4 text-gold" />
                <span className="font-display text-gold text-xs tracking-[0.3em] uppercase">
                  Open in Google Maps
                </span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DirectionsSection;
