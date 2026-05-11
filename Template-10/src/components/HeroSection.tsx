import floralFrame from "@/assets/floral-frame.png";
import goldCross from "@/assets/gold-cross.png";
import goldDivider from "@/assets/gold-divider.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-ivory px-4 py-16">
      {/* Background pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `repeating-linear-gradient(45deg, hsl(var(--gold)) 0, hsl(var(--gold)) 1px, transparent 0, transparent 50%)`,
        backgroundSize: '20px 20px'
      }} />

      {/* Gold cross at top */}
      <div className="animate-fade-up mb-4">
        <img src={goldCross} alt="Golden cross" width={80} height={80} className="animate-shimmer" />
      </div>

      {/* Invitation text */}
      <p className="animate-fade-up-delay-1 font-cinzel text-sm md:text-base tracking-[0.4em] uppercase text-burgundy mb-6">
        Together with their families
      </p>

      <p className="animate-fade-up-delay-1 font-body text-lg md:text-xl text-muted-foreground italic mb-8">
        Request the honour of your presence at the marriage of
      </p>

      {/* Floral frame with names */}
      <div className="relative animate-fade-up-delay-2 w-[360px] h-[360px] md:w-[500px] md:h-[500px] flex items-center justify-center">
        <img
          src={floralFrame}
          alt="Floral frame"
          width={500}
          height={500}
          className="absolute inset-0 w-full h-full object-contain"
        />
        <div className="relative z-10 text-center px-10 overflow-visible flex flex-col items-center justify-center">
          <h1 className="font-script text-[2.5rem] md:text-[3.2rem] text-gradient-gold" style={{ lineHeight: '2', paddingTop: '0.5rem' }}>
            Solomon
          </h1>
          <p className="font-royal text-xl md:text-2xl text-gold my-0 leading-none">&</p>
          <h1 className="font-script text-[2.5rem] md:text-[3.2rem] text-gradient-gold" style={{ lineHeight: '2', paddingTop: '0.5rem' }}>
            Tigist
          </h1>
        </div>
      </div>

      {/* Divider */}
      <img src={goldDivider} alt="" loading="lazy" width={300} height={60} className="my-6 w-[250px] md:w-[300px] animate-fade-up-delay-3" />

      {/* Date */}
      <div className="animate-fade-up-delay-3 text-center">
        <p className="font-cinzel text-sm tracking-[0.3em] uppercase text-burgundy mb-2">Save the Date</p>
        <p className="font-royal text-2xl md:text-3xl text-gold">December 28, 2026</p>
        <p className="font-body text-lg text-muted-foreground mt-2 italic">Saturday, 2:00 in the afternoon</p>
      </div>

      {/* Scroll indicator */}
      <div className="mt-10 animate-float">
        <div className="flex flex-col items-center gap-2">
          <p className="font-body text-base md:text-lg text-muted-foreground italic">Scroll to enter the garden</p>
          <svg width="24" height="36" viewBox="0 0 24 36" className="text-gold">
            <path d="M12 0 L12 30 M6 24 L12 30 L18 24" stroke="currentColor" strokeWidth="1.5" fill="none" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
