import gardenArch from "@/assets/garden-arch.jpg";
import habeshasCross from "@/assets/habesha-cross.png";
import goldDivider from "@/assets/gold-divider.png";

const GardenSection = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Garden arch image */}
      <div className="relative h-[60vh] md:h-[80vh]">
        <img
          src={gardenArch}
          alt="Royal garden archway"
          loading="lazy"
          width={1920}
          height={1080}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <img src={habeshasCross} alt="Habesha cross" loading="lazy" width={100} height={100} className="mb-6 animate-shimmer" />
          <p className="font-cinzel text-xs md:text-sm tracking-[0.5em] uppercase mb-4 drop-shadow-lg text-white">
            A Blessing of Love
          </p>
          <blockquote className="max-w-xl font-display text-xl md:text-2xl italic leading-relaxed drop-shadow-lg text-white">
            "And now these three remain: faith, hope and love. But the greatest of these is love."
          </blockquote>
          <p className="font-cinzel text-sm mt-4 drop-shadow-lg text-white">— 1 Corinthians 13:13</p>
        </div>
      </div>

      {/* Garden pattern transition */}
      <div className="bg-ivory py-16 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <img src={goldDivider} alt="" loading="lazy" width={250} height={50} className="mx-auto mb-8 w-[200px]" />
          <p className="font-body text-xl md:text-2xl text-foreground leading-relaxed">
            With hearts full of joy and gratitude to God, we invite you to witness 
            and celebrate the union of two souls, joined together in His eternal love.
          </p>
          <p className="font-body text-lg text-muted-foreground mt-6 italic">
            Your presence would make our day truly complete.
          </p>
          <img src={goldDivider} alt="" loading="lazy" width={250} height={50} className="mx-auto mt-8 w-[200px] rotate-180" />
        </div>
      </div>
    </section>
  );
};

export default GardenSection;
