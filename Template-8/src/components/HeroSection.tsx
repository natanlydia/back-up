import { useEffect, useState } from "react";
import coupleImg from "@/assets/couple-1.jpg";

const HeroSection = () => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 300),
      setTimeout(() => setPhase(2), 1200),
      setTimeout(() => setPhase(3), 2200),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img src={coupleImg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-background/75" />
        <div className="absolute inset-0 radial-glow" />
      </div>

      <div className="relative z-20 text-center px-6">
        {/* Decorative flourish */}
        <div className={`mt-16 mb-8 transition-all duration-[1500ms] ${phase >= 1 ? "opacity-100 scale-100" : "opacity-0 scale-50"}`}>
          <p className="font-script text-3xl md:text-4xl text-gold-light">Together Forever</p>
        </div>

        <h1 className={`text-5xl md:text-7xl lg:text-8xl font-bold tracking-wide text-glow-warm transition-all duration-[2000ms] ease-out ${phase >= 1 ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}
          style={{ color: "hsl(var(--cream))", fontFamily: "'Cormorant Garamond', serif" }}>
          Lydia
          <span className="block font-script text-3xl md:text-5xl my-3 font-normal text-gold">&amp;</span>
          Eyuel
        </h1>

        <p className={`font-body text-lg md:text-xl mt-8 tracking-[0.2em] uppercase transition-all duration-[1500ms] ${phase >= 2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          style={{ color: "hsl(var(--blush))" }}>
          Invite You To An Evening Of Love
        </p>

        <p className={`font-body text-sm mt-4 tracking-widest uppercase transition-all duration-[1500ms] delay-300 ${phase >= 3 ? "opacity-100" : "opacity-0"}`}
          style={{ color: "hsl(var(--muted-foreground))" }}>
          December 28, 2025 • Addis Ababa
        </p>

        <div className={`mt-16 animate-float transition-opacity duration-1000 ${phase >= 3 ? "opacity-100" : "opacity-0"}`}>
          <div className="w-px h-12 mx-auto bg-gradient-to-b from-gold to-transparent" />
          <p className="text-xs mt-3 tracking-widest uppercase text-muted-foreground font-body">Scroll</p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
