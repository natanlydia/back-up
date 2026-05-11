import { useEffect, useRef, useState } from "react";
import coupleVenue from "@/assets/couple-venue.jpg";
import brideHome from "@/assets/bride-home.jpg";
import groomHome from "@/assets/groom-home.jpg";

const locations = [
  {
    title: "Wedding Venue",
    place: "Capital Hotel & Spa",
    address: "Addis Ababa, Ethiopia",
    directionsUrl: "https://maps.google.com/?q=9.0054,38.7636",
    icon: "💒",
    image: coupleVenue,
  },
  {
    title: "Bride's Family Home",
    place: "Lydia's Residence",
    address: "Bole, Addis Ababa",
    directionsUrl: "https://maps.google.com/?q=9.0107,38.7984",
    icon: "🏠",
    image: brideHome,
  },
  {
    title: "Groom's Family Home",
    place: "Eyuel's Residence",
    address: "Kazanchis, Addis Ababa",
    directionsUrl: "https://maps.google.com/?q=9.0173,38.7612",
    icon: "🏠",
    image: groomHome,
  },
];

const VenueSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-6">
      <div className="text-center mb-12">
        <p className="font-script text-2xl text-gold-light mb-2">Find Us</p>
        <h2 className="font-display text-3xl md:text-4xl text-cream text-glow-warm">Locations</h2>
        <div className="w-20 h-px mx-auto mt-4 bg-gradient-to-r from-transparent via-gold to-transparent" />
      </div>

      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
        {locations.map((loc, i) => (
          <div key={i}
            className={`rounded-2xl overflow-hidden transition-all duration-700 hover:scale-[1.03] ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{
              transitionDelay: `${i * 200}ms`,
              background: "linear-gradient(135deg, hsl(var(--card)), hsl(var(--secondary)))",
              border: "1px solid hsl(var(--gold) / 0.3)",
              boxShadow: "0 10px 30px rgba(0,0,0,0.3), 0 0 20px rgba(193,120,80,0.1)",
            }}>
            {/* Image */}
            <div className="relative h-52 overflow-hidden">
              <img src={loc.image} alt={loc.title} className="w-full h-full object-cover" loading="lazy" width={640} height={640} />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
            </div>

            <div className="p-6 text-center">
              <span className="text-2xl mb-2 block">{loc.icon}</span>
              <h3 className="font-display text-lg text-cream mb-1">{loc.title}</h3>
              <p className="text-sm text-muted-foreground font-body">{loc.place}</p>
              <p className="text-xs text-muted-foreground font-body mb-4">{loc.address}</p>
              <a href={loc.directionsUrl} target="_blank" rel="noopener noreferrer"
                className="inline-block gradient-btn px-6 py-2 rounded-lg font-body text-xs tracking-widest uppercase">
                Get Directions
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default VenueSection;
