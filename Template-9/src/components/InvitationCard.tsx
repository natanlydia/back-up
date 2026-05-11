import { useEffect, useRef, useState } from "react";
import floralCorner from "@/assets/floral-corner.png";

const InvitationCard = () => {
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
    <section id="invitation" className="wedding-section flex items-center justify-center">
      <div
        ref={ref}
        className={`relative max-w-lg w-full mx-auto p-10 md:p-16 bg-ivory gold-border rounded-sm transition-all duration-[1.5s] ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
        style={{ animation: visible ? "floatSlow 6s ease-in-out infinite" : "none" }}
      >
        {/* Floral corners */}
        <img src={floralCorner} alt="" className="absolute top-0 left-0 w-28 md:w-36 -translate-x-2 -translate-y-2 pointer-events-none" />
        <img src={floralCorner} alt="" className="absolute bottom-0 right-0 w-28 md:w-36 translate-x-2 translate-y-2 rotate-180 pointer-events-none" />

        <div className="text-center relative z-10">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-burgundy-light">
            Together with their families
          </p>
          <h2 className="font-display italic text-4xl md:text-5xl mt-6">
            Lydia & Emanual
          </h2>
          <div className="my-6 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gold" />
            <span className="text-gold text-sm">✦</span>
            <span className="h-px w-10 bg-gold" />
          </div>
          <p className="body-text text-sm leading-relaxed">
            Request the pleasure of your company<br />
            at the celebration of their marriage
          </p>
          <div className="mt-8 space-y-2">
            <p className="font-display text-lg">Saturday, September 14, 2026</p>
            <p className="body-text text-sm">At Four O'Clock in the Afternoon</p>
            <p className="body-text text-sm mt-4">
              The Grand Garden Venue<br />
              123 Rose Boulevard, Beverly Hills, CA
            </p>
          </div>
          <div className="mt-8">
            <p className="font-body text-xs tracking-[0.2em] uppercase text-gold">
              Dinner & Dancing to Follow
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InvitationCard;
