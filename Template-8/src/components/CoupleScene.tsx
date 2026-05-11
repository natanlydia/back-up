import couple1 from "@/assets/couple-1.jpg";
import couple2 from "@/assets/couple-2.jpg";
import couple3 from "@/assets/couple-3.jpg";
import couple4 from "@/assets/couple-4.jpg";
import couple5 from "@/assets/couple-5.jpg";
import couple6 from "@/assets/couple-6.jpg";
import { useEffect, useRef, useState, useCallback } from "react";

const storyCards = [
  { image: couple1, title: "How We Met", text: "Our paths crossed on an ordinary day that turned into something extraordinary. A chance encounter that neither of us expected, but both of us needed.", year: "2020" },
  { image: couple2, title: "The First Smile", text: "That first genuine smile between us lit up a spark. From that moment, we knew something beautiful was beginning to unfold.", year: "2021" },
  { image: couple3, title: "First Date", text: "A quiet evening that turned into hours of heartfelt conversation. The world seemed to disappear as we discovered our deep connection.", year: "2021" },
  { image: couple4, title: "Growing Together", text: "Through every season, our love only deepened. Adventures big and small, woven into the fabric of our story.", year: "2022" },
  { image: couple5, title: "The Proposal", text: "Under the stars, with hearts full of certainty, the question was asked — and the answer was forever.", year: "2024" },
  { image: couple6, title: "Forever Begins", text: "Now we celebrate the beginning of our forever. An evening of love, laughter, and unforgettable memories.", year: "2025" },
];

const CoupleScene = () => {
  const totalCards = storyCards.length;
  // We prepend and append clones for seamless looping
  // Layout: [clone last 3] [real 0..5] [clone first 3]
  const visibleCount = 3;
  const extendedCards = [
    ...storyCards.slice(-visibleCount),
    ...storyCards,
    ...storyCards.slice(0, visibleCount),
  ];

  const [currentIndex, setCurrentIndex] = useState(visibleCount); // start at first real card
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const slideWidth = 100 / visibleCount;

  const goToNext = useCallback(() => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  }, []);

  const goToPrev = useCallback(() => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev - 1);
  }, []);

  // Auto-play
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      if (!paused) goToNext();
    }, 4000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [paused, goToNext]);

  // Seamless loop reset (no transition)
  useEffect(() => {
    if (!isTransitioning) return;
    const timeout = setTimeout(() => {
      // If we've scrolled past the last real card, jump to the first real card
      if (currentIndex >= totalCards + visibleCount) {
        setIsTransitioning(false);
        setCurrentIndex(visibleCount);
      }
      // If we've scrolled before the first real card, jump to the last real card
      if (currentIndex < visibleCount) {
        setIsTransitioning(false);
        setCurrentIndex(totalCards + visibleCount - 1);
      }
    }, 2000); // match transition duration
    return () => clearTimeout(timeout);
  }, [currentIndex, isTransitioning, totalCards, visibleCount]);

  // Touch/swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goToNext();
      else goToPrev();
    }
  };

  const realIndex = ((currentIndex - visibleCount) % totalCards + totalCards) % totalCards;

  return (
    <section className="py-20 px-6">
      <div className="text-center mb-12">
        <p className="font-script text-2xl text-gold-light mb-2">Our Journey</p>
        <h2 className="font-display text-3xl md:text-4xl text-cream text-glow-warm">Our Love Story</h2>
        <div className="w-20 h-px mx-auto mt-4 bg-gradient-to-r from-transparent via-gold to-transparent" />
      </div>

      <div
        className="max-w-5xl mx-auto overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex"
          style={{
            transform: `translateX(-${currentIndex * slideWidth}%)`,
            transition: isTransitioning ? "transform 2s cubic-bezier(0.25, 0.1, 0.25, 1)" : "none",
          }}
        >
          {extendedCards.map((card, i) => (
            <div key={i} className="flex-shrink-0 w-full md:w-1/3 px-3">
              <div className="flip-card h-[420px] rounded-2xl cursor-pointer">
                <div className="flip-card-inner relative w-full h-full">
                  {/* Front - Image */}
                  <div className="flip-card-front absolute inset-0 rounded-2xl overflow-hidden"
                    style={{ boxShadow: "0 8px 32px rgba(193, 120, 80, 0.25), 0 0 0 1px hsl(var(--gold) / 0.3)" }}>
                    <img src={card.image} alt={card.title} className="w-full h-full object-cover" loading="lazy" width={640} height={800} />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <span className="text-xs tracking-[0.3em] uppercase font-body text-gold-light">{card.year}</span>
                      <h3 className="font-display text-xl mt-1 text-cream">{card.title}</h3>
                    </div>
                  </div>
                  {/* Back - Story */}
                  <div className="flip-card-back absolute inset-0 rounded-2xl overflow-hidden flex flex-col items-center justify-center p-8 text-center"
                    style={{
                      background: "linear-gradient(135deg, hsl(var(--card)), hsl(var(--secondary)))",
                      border: "2px solid hsl(var(--gold) / 0.4)",
                      boxShadow: "0 8px 32px rgba(193, 120, 80, 0.25)",
                    }}>
                    <span className="text-xs tracking-[0.3em] uppercase font-body text-gold mb-3">{card.year}</span>
                    <h3 className="font-display text-2xl mb-4 text-cream">{card.title}</h3>
                    <div className="w-12 h-px bg-gradient-to-r from-transparent via-gold to-transparent mb-4" />
                    <p className="font-body text-muted-foreground leading-relaxed text-sm">{card.text}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dots indicator */}
      <div className="flex justify-center gap-2 mt-8">
        {storyCards.map((_, i) => (
          <button
            key={i}
            onClick={() => { setIsTransitioning(true); setCurrentIndex(i + visibleCount); }}
            className={`w-2 h-2 rounded-full transition-all ${realIndex === i ? "bg-gold w-6" : "bg-muted-foreground/30"}`}
          />
        ))}
      </div>
    </section>
  );
};

export default CoupleScene;
