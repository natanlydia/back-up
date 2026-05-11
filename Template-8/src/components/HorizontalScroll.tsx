import { useEffect, useRef, useState } from "react";

const eventDetails = [
  { title: "The Ceremony", time: "6:00 PM", location: "Capital Hotel Grand Hall", desc: "An intimate ceremony where we exchange our vows surrounded by those we love most.", icon: "💒" },
  { title: "Cocktail Hour", time: "7:00 PM", location: "The Terrace", desc: "Enjoy handcrafted cocktails and hors d'oeuvres as the sun sets over the city.", icon: "🥂" },
  { title: "Reception & Dinner", time: "8:00 PM", location: "The Grand Ballroom", desc: "A celebration of love with dinner, music, and dancing under the stars.", icon: "🎶" },
];

const HorizontalScroll = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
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
        <p className="font-script text-2xl text-gold-light mb-2">The Celebration</p>
        <h2 className="font-display text-3xl md:text-4xl text-cream text-glow-warm">The Evening</h2>
        <div className="w-20 h-px mx-auto mt-4 bg-gradient-to-r from-transparent via-gold to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6">
        {eventDetails.map((event, i) => (
          <div key={i}
            className={`rounded-2xl p-8 text-center transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{
              transitionDelay: `${i * 200}ms`,
              background: "linear-gradient(135deg, rgba(140,60,80,0.1), rgba(210,170,120,0.05))",
              border: "1px solid hsl(var(--border))",
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
            }}>
            <span className="text-4xl mb-4 block">{event.icon}</span>
            <span className="text-xs tracking-[0.3em] uppercase font-body text-gold">{event.time}</span>
            <h3 className="font-display text-xl mt-3 mb-2 text-cream">{event.title}</h3>
            <p className="text-sm text-muted-foreground font-body mb-4">{event.location}</p>
            <div className="w-10 h-px mx-auto mb-4 bg-gradient-to-r from-transparent via-gold to-transparent" />
            <p className="font-body text-muted-foreground leading-relaxed text-sm">{event.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HorizontalScroll;
