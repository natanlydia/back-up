import { useEffect, useRef, useState } from "react";
import { RotateCw } from "lucide-react";

const FloatingCard = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [linePhase, setLinePhase] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          setTimeout(() => setLinePhase(1), 500);
          setTimeout(() => setLinePhase(2), 1200);
          setTimeout(() => setLinePhase(3), 1800);
          setTimeout(() => setLinePhase(4), 2400);
        }
      },
      { threshold: 0.3 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative py-24 flex items-center justify-center px-6">
      <div className="absolute inset-0 radial-glow opacity-30" />

      <div
        ref={cardRef}
        className={`relative z-20 max-w-lg w-full transition-all duration-[1500ms] ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
        style={{ perspective: "1000px" }}
        onMouseEnter={() => setFlipped(true)}
        onMouseLeave={() => setFlipped(false)}
        onClick={() => setFlipped((f) => !f)}
      >
        <div
          className="relative w-full transition-transform duration-[1800ms]"
          style={{
            transformStyle: "preserve-3d",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
            transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          {/* Front */}
          <div
            className="rounded-2xl p-10 md:p-16 text-center"
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              background: "linear-gradient(135deg, rgba(140,60,80,0.2), rgba(210,170,120,0.1))",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(210, 170, 120, 0.25)",
              boxShadow: visible ? "0 10px 50px rgba(0,0,0,0.3), 0 0 40px rgba(193,120,80,0.15)" : "none",
            }}
          >
            <p className={`font-body text-xs tracking-[0.5em] uppercase text-muted-foreground mb-6 transition-all duration-700 ${linePhase >= 1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
              You Are Cordially Invited
            </p>
            <div className={`w-16 h-px mx-auto mb-8 transition-all duration-700 ${linePhase >= 1 ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}`}
              style={{ background: "var(--gradient-wedding)" }} />
            <h2 className={`font-display text-2xl md:text-3xl mb-4 text-glow-warm transition-all duration-700 ${linePhase >= 2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
              style={{ color: "hsl(var(--cream))" }}>
              Join Us
            </h2>
            <p className={`font-body text-foreground/80 leading-relaxed mb-6 transition-all duration-700 ${linePhase >= 3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
              As we celebrate the beginning of our forever. An evening of love,
              laughter, and unforgettable memories awaits you.
            </p>
            <div className={`w-16 h-px mx-auto mb-8 transition-all duration-700 ${linePhase >= 3 ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}`}
              style={{ background: "var(--gradient-wedding)" }} />
            <div className={`space-y-2 font-body text-sm text-muted-foreground transition-all duration-700 ${linePhase >= 4 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
              <p>Saturday, December 28th, 2025</p>
              <p className="text-gold">6:00 PM</p>
              <p>Capital Hotel, Addis Ababa</p>
            </div>
            
            {/* Flip Indicator */}
            <div className={`mt-8 flex flex-col items-center gap-2 transition-all duration-700 ${linePhase >= 4 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
              <div className="flex items-center gap-2 text-gold/60 text-xs font-body tracking-wider">
                <RotateCw size={14} className="animate-spin-slow" />
                <span>Click or hover to flip</span>
              </div>
              <div className="w-8 h-1 rounded-full bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
            </div>
          </div>

          {/* Back - Message from Bride & Groom */}
          <div
            className="absolute inset-0 rounded-2xl p-10 md:p-16 text-center flex flex-col items-center justify-center"
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              background: "linear-gradient(135deg, rgba(140,60,80,0.25), rgba(210,170,120,0.12))",
              backdropFilter: "blur(20px)",
              border: "2px solid rgba(210, 170, 120, 0.3)",
              boxShadow: "0 10px 50px rgba(0,0,0,0.3), 0 0 40px rgba(193,120,80,0.15)",
            }}
          >
            <p className="font-script text-3xl md:text-4xl text-gold mb-6">A Message For You</p>
            <div className="w-16 h-px mx-auto mb-6" style={{ background: "var(--gradient-wedding)" }} />
            <p className="font-body text-foreground/85 leading-relaxed text-sm md:text-base mb-6 max-w-sm">
              To our dearest family and friends — your love and presence have shaped who we are today.
              We are beyond grateful that you will share this magical evening with us.
              Together, let us celebrate love, joy, and the beautiful journey ahead.
            </p>
            <p className="font-script text-xl text-gold-light">With all our love,</p>
            <p className="font-display text-lg mt-2" style={{ color: "hsl(var(--cream))" }}>
              Lydia & Eyuel
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FloatingCard;