import goldDivider from "@/assets/gold-divider.png";
import { MapPin, Clock, Church } from "lucide-react";

const LocationSection = () => {
  const mapUrl = "https://www.google.com/maps/search/?api=1&query=Holy+Trinity+Cathedral+Addis+Ababa+Ethiopia";

  return (
    <section className="relative py-20 px-6 bg-burgundy overflow-hidden">
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `repeating-linear-gradient(45deg, hsl(var(--gold)) 0, hsl(var(--gold)) 1px, transparent 0, transparent 50%)`,
        backgroundSize: '30px 30px'
      }} />

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <p className="font-cinzel text-xs md:text-sm tracking-[0.5em] uppercase text-gold-light mb-4">
          The Celebration Awaits
        </p>
        <h2 className="font-royal text-2xl md:text-3xl text-gold mb-4">
          Venue
        </h2>

        <img src={goldDivider} alt="" loading="lazy" width={200} height={40} className="mx-auto mb-10 w-[180px] opacity-60" />

        {/* Ceremony */}
        <div className="mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Church className="w-5 h-5 text-gold" />
            <p className="font-cinzel text-sm tracking-[0.3em] uppercase text-gold-light">
              Holy Ceremony
            </p>
          </div>
          <h3 className="font-display text-xl md:text-2xl text-ivory mb-2">
            Holy Trinity Cathedral
          </h3>
          <div className="flex items-center justify-center gap-2 mb-2">
            <MapPin className="w-4 h-4 text-gold/70" />
            <p className="font-body text-base text-ivory/80">
              Addis Ababa, Ethiopia
            </p>
          </div>
          <div className="flex items-center justify-center gap-2 mb-6">
            <Clock className="w-4 h-4 text-gold/70" />
            <p className="font-body text-base text-ivory/80">
              Saturday, December 28, 2026 — 2:00 PM
            </p>
          </div>

          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-lg border-2 border-gold text-gold font-cinzel text-sm tracking-[0.2em] uppercase hover:bg-gold/10 transition-colors"
          >
            <MapPin className="w-4 h-4" />
            Click Here to View in Map
          </a>
        </div>

        {/* Reception */}
        <div>
          <p className="font-cinzel text-sm tracking-[0.3em] uppercase text-gold-light mb-3">
            ✦ Reception to Follow ✦
          </p>
          <h3 className="font-display text-xl md:text-2xl text-ivory mb-2">
            Royal Garden Banquet Hall
          </h3>
          <p className="font-body text-base text-ivory/80">
            Immediately following the ceremony
          </p>
        </div>

        <img src={goldDivider} alt="" loading="lazy" width={200} height={40} className="mx-auto mt-10 w-[180px] opacity-60 rotate-180" />
      </div>
    </section>
  );
};

export default LocationSection;
