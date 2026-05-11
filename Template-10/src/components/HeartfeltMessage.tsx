import gardenPattern from "@/assets/garden-pattern.jpg";
import goldDivider from "@/assets/gold-divider.png";

const HeartfeltMessage = () => {
  return (
    <section className="relative py-20 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={gardenPattern} alt="" loading="lazy" width={1920} height={1080} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <p className="font-cinzel text-xs md:text-sm tracking-[0.5em] uppercase text-gold-light mb-6">
          A Message From Our Hearts
        </p>

        <img src={goldDivider} alt="" loading="lazy" width={200} height={40} className="mx-auto mb-8 w-[180px] opacity-80" />

        <div className="space-y-6">
          <p className="font-body text-lg md:text-xl text-white leading-relaxed">
            Dearest Family & Friends,
          </p>
          <p className="font-body text-lg md:text-xl text-white/90 leading-relaxed">
            Every beautiful love story is written by the hand of God, and ours is no exception. 
            From the moment our paths crossed, we knew that something divine was at work. 
            Today, as we prepare to take this sacred step, we are overwhelmed with gratitude 
            for each of you who has shaped our lives and nurtured our love.
          </p>
          <p className="font-body text-lg md:text-xl text-white/90 leading-relaxed">
            You are not just guests at our wedding — you are the family that has held us, 
            the friends who have encouraged us, and the community that has blessed us. 
            Your love and prayers have carried us to this beautiful moment.
          </p>
          <p className="font-body text-lg md:text-xl text-white/90 leading-relaxed">
            We humbly ask for your continued blessings as we begin this new chapter together. 
            May your presence on our special day fill our hearts with the same warmth and 
            joy you have always given us.
          </p>
          <p className="font-script text-3xl md:text-4xl text-gold mt-8">
            With all our love,
          </p>
          <p className="font-royal text-lg text-gold-light">
            Solomon & Tigist
          </p>
        </div>

        <img src={goldDivider} alt="" loading="lazy" width={200} height={40} className="mx-auto mt-8 w-[180px] rotate-180" />
      </div>
    </section>
  );
};

export default HeartfeltMessage;
