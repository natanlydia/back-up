import { useEffect, useRef, useState } from "react";
import { Church, UtensilsCrossed, Music, PartyPopper } from "lucide-react";
import { FloatingHearts, CornerFloral, VeilSwag } from "./WeddingDecorations";

const events = [
  { icon: Church, time: "4:00 PM", title: "Ceremony", desc: "Exchange of vows in the Grand Garden" },
  { icon: UtensilsCrossed, time: "5:30 PM", title: "Dinner Reception", desc: "A curated five-course dining experience" },
  { icon: Music, time: "7:30 PM", title: "First Dance", desc: "The couple's first dance together" },
  { icon: PartyPopper, time: "8:00 PM", title: "Celebration", desc: "Dancing, laughter, and unforgettable memories" },
];

const EventDetails = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="wedding-section relative" ref={ref} style={{ background: "linear-gradient(180deg, hsl(30 100% 97%) 0%, hsl(344 60% 95%) 50%, hsl(43 76% 97%) 100%)" }}>
      <FloatingHearts count={8} />
      <CornerFloral position="top-left" />
      <CornerFloral position="top-right" />

      {/* Veil swag at top */}
      <div className="absolute top-0 left-0 right-0">
        <VeilSwag />
      </div>

      <div className="text-center mb-16 relative z-10">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-4">The Celebration</p>
        <h2 className="section-heading">Wedding Day Schedule</h2>
      </div>

      <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
        {events.map((event, i) => {
          const Icon = event.icon;
          return (
            <div
              key={i}
              className={`relative text-center p-8 bg-ivory/80 rounded-sm gold-border transition-all duration-[1.2s] ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <Icon className="w-8 h-8 text-gold mx-auto mb-4" strokeWidth={1.2} />
              <p className="font-body text-xs tracking-[0.2em] uppercase text-gold mb-2">{event.time}</p>
              <h3 className="font-display italic text-xl mb-2">{event.title}</h3>
              <p className="body-text text-sm">{event.desc}</p>
            </div>
          );
        })}
      </div>

      <CornerFloral position="bottom-left" />
      <CornerFloral position="bottom-right" />
    </section>
  );
};

export default EventDetails;
