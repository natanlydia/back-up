import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Romantic floral background"
          className="w-full h-full object-cover blur-[1px] scale-105"
          loading="eager"
        />
        <div className="absolute inset-0 bg-ivory/40" />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, hsl(var(--blush) / 0.2) 0%, hsl(var(--ivory)) 70%)" }} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
        <p className="font-body text-sm md:text-base tracking-[0.3em] uppercase text-burgundy-light fade-up">
          We're Getting Married
        </p>
        <div className="my-8 flex items-center justify-center gap-4 fade-up fade-up-delay-1">
          <span className="h-px w-16 bg-gold" />
          <span className="text-gold text-2xl">♥</span>
          <span className="h-px w-16 bg-gold" />
        </div>
        <div className="font-display italic text-5xl md:text-7xl lg:text-8xl leading-tight fade-up fade-up-delay-2 text-left inline-block">
          <span className="block">Emanual</span>
          <span className="block text-center text-3xl md:text-5xl lg:text-6xl my-2">&</span>
          <span className="block pl-12 md:pl-20 lg:pl-28">Lydia</span>
        </div>
        <p className="mt-8 font-body text-sm md:text-base tracking-[0.2em] text-burgundy fade-up fade-up-delay-3">
          Saturday, September 14, 2026
        </p>
        <div className="mt-12 fade-up fade-up-delay-4">
          <a
            href="#invitation"
            className="inline-block font-body text-xs tracking-[0.3em] uppercase bg-burgundy text-ivory px-8 py-4 rounded-sm transition-all duration-500 hover:shadow-[0_0_25px_hsl(var(--gold)/0.4)] hover:bg-burgundy/90 hover:tracking-[0.4em]"
          >
            View Our Invitation
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 fade-up fade-up-delay-4">
        <div className="w-px h-12 bg-gold/50 mx-auto animate-float-slow" />
      </div>
    </section>
  );
};

export default HeroSection;
