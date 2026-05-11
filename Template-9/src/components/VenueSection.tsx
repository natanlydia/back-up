import { useEffect, useRef, useState } from "react";
import { MapPin, Navigation } from "lucide-react";
import { CornerFloral, FloralDivider } from "./WeddingDecorations";

const VenueSection = () => {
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
    <section className="wedding-section relative" ref={ref}>
      <CornerFloral position="top-right" />
      <CornerFloral position="bottom-left" />

      <div className="text-center mb-16">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-4">The Venue</p>
        <h2 className="section-heading">Where Dreams Come True</h2>
        <FloralDivider className="mt-6" />
      </div>

      <div
        className={`max-w-4xl mx-auto transition-all duration-[1.5s] ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="gold-border rounded-sm overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.7!2d-118.4!3d34.07!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDA0JzEyLjAiTiAxMTjCsDI0JzAwLjAiVw!5e0!3m2!1sen!2sus!4v1609459200000!5m2!1sen!2sus"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Wedding Venue Location"
          />
        </div>

        <div className="text-center mt-10 space-y-4">
          <div className="flex items-center justify-center gap-2">
            <MapPin className="w-5 h-5 text-gold" strokeWidth={1.2} />
            <p className="body-text text-sm">The Grand Garden Venue • 123 Rose Boulevard, Beverly Hills, CA</p>
          </div>
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-body text-xs tracking-[0.2em] uppercase text-gold border border-gold px-8 py-3 rounded-sm transition-all duration-500 hover:bg-gold hover:text-ivory"
          >
            <Navigation className="w-4 h-4" strokeWidth={1.2} />
            Get Directions
          </a>
        </div>
      </div>
    </section>
  );
};

export default VenueSection;
