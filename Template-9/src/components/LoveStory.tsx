import { useEffect, useRef, useState, useCallback } from "react";
import { Heart } from "lucide-react";

const stories = [
  {
    title: "How We Met",
    date: "June 2019",
    text: "It was a warm summer evening at a mutual friend's gathering. Our eyes met across the room, and from that moment, something magical began to unfold. A simple conversation turned into hours of laughter and connection.",
  },
  {
    title: "Our Journey",
    date: "2019 — 2025",
    text: "Through countless adventures, quiet Sunday mornings, and everything in between, our love grew deeper with each passing day. From exploring new cities to building a home together, every moment strengthened our bond.",
  },
  {
    title: "The Proposal",
    date: "December 2025",
    text: "Under a canopy of winter stars, with snowflakes gently falling around us, Emanual got down on one knee. With tears of joy and hearts full of love, Lydia said yes — and a new chapter of forever began.",
  },
];

// Small rose SVG component
const Rose = ({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    style={style}
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 2C12 2 9.5 5.5 9.5 8.5C9.5 10 10.5 11.5 12 12C13.5 11.5 14.5 10 14.5 8.5C14.5 5.5 12 2 12 2Z" opacity="0.8" />
    <path d="M12 12C10 11 7.5 10.5 6 11.5C4.5 12.5 5 14.5 6.5 15.5C8 16.5 10.5 16 12 14.5" opacity="0.6" />
    <path d="M12 12C14 11 16.5 10.5 18 11.5C19.5 12.5 19 14.5 17.5 15.5C16 16.5 13.5 16 12 14.5" opacity="0.6" />
    <path d="M12 14.5C10.5 15.5 9 17.5 9.5 19C10 20.5 11.5 21 12 21C12.5 21 14 20.5 14.5 19C15 17.5 13.5 15.5 12 14.5Z" opacity="0.7" />
    <path d="M12 17V22" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.4" />
    <path d="M10 19.5C10 19.5 11 19 12 20" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.3" />
  </svg>
);

const ZigzagPath = () => {
  const pathRef = useRef<SVGSVGElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const roseCount = 12; // roses per segment

  const handleScroll = useCallback(() => {
    if (!pathRef.current) return;
    const rect = pathRef.current.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const totalHeight = rect.height;
    const scrolled = viewportHeight - rect.top;
    const progress = Math.max(0, Math.min(1, scrolled / (totalHeight * 0.55)));
    setScrollProgress(progress);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Generate zigzag points: center -> right -> center -> left -> center
  // Each story node is at y positions roughly 0%, 50%, 100% of the container
  const generateZigzagPoints = (width: number, height: number) => {
    const centerX = width / 2;
    const amplitude = width * 0.15;
    const points: { x: number; y: number }[] = [];
    const segments = 40;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const y = t * height;
      // Zigzag: goes right for first half, left for second half, creating S-curve
      const phase = t * Math.PI * 2;
      const x = centerX + Math.sin(phase) * amplitude;
      points.push({ x, y });
    }
    return points;
  };

  const width = 200;
  const height = 600;
  const points = generateZigzagPoints(width, height);

  // Build SVG path
  const pathD = points.reduce((acc, p, i) => {
    if (i === 0) return `M ${p.x} ${p.y}`;
    const prev = points[i - 1];
    const cpX1 = prev.x;
    const cpY1 = prev.y + (p.y - prev.y) * 0.5;
    const cpX2 = p.x;
    const cpY2 = prev.y + (p.y - prev.y) * 0.5;
    return `${acc} C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${p.x} ${p.y}`;
  }, "");

  // Place roses along the path based on scroll progress
  const totalRoses = roseCount * 2; // roses across both segments
  const visibleRoses = Math.floor(scrollProgress * totalRoses);

  const getRosePositions = () => {
    const positions: { x: number; y: number; delay: number; rotation: number }[] = [];
    for (let i = 0; i < totalRoses; i++) {
      const t = (i + 0.5) / totalRoses;
      const idx = Math.floor(t * (points.length - 1));
      const nextIdx = Math.min(idx + 1, points.length - 1);
      const frac = t * (points.length - 1) - idx;
      const x = points[idx].x + (points[nextIdx].x - points[idx].x) * frac;
      const y = points[idx].y + (points[nextIdx].y - points[idx].y) * frac;
      const rotation = Math.random() * 360;
      positions.push({ x, y, delay: i * 0.05, rotation });
    }
    return positions;
  };

  const rosePositions = useRef(getRosePositions()).current;

  return (
    <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 hidden md:block" style={{ width: `${width}px` }}>
      <svg
        ref={pathRef}
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-full"
        preserveAspectRatio="none"
        style={{ overflow: "visible" }}
      >
        {/* The zigzag line */}
        <path
          d={pathD}
          fill="none"
          stroke="var(--gold, #B8860B)"
          strokeWidth="2"
          opacity="0.4"
          strokeDasharray="6 6"
        />

        {/* Animated line that follows scroll */}
        <path
          d={pathD}
          fill="none"
          stroke="var(--gold, #B8860B)"
          strokeWidth="3"
          opacity="0.7"
          strokeDasharray="1000"
          strokeDashoffset={1000 - scrollProgress * 1000}
          style={{ transition: "stroke-dashoffset 0.3s ease-out" }}
        />
      </svg>

      {/* Roses along the path */}
      {rosePositions.map((pos, i) => (
        <Rose
          key={i}
          className="absolute text-gold"
          style={{
            left: `${(pos.x / width) * 100}%`,
            top: `${(pos.y / height) * 100}%`,
            width: "16px",
            height: "16px",
            transform: `translate(-50%, -50%) rotate(${pos.rotation}deg) scale(${i < visibleRoses ? 1 : 0})`,
            opacity: i < visibleRoses ? 0.7 : 0,
            transition: `all 0.6s ease-out ${pos.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

const LoveStory = () => {
  return (
    <section className="wedding-section">
      <div className="text-center mb-16">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-4">Our Love Story</p>
        <h2 className="section-heading">A Journey of Love</h2>
      </div>

      <div className="relative max-w-3xl mx-auto">
        <ZigzagPath />

        {stories.map((story, i) => (
          <TimelineItem key={i} story={story} index={i} />
        ))}
      </div>
    </section>
  );
};

const TimelineItem = ({ story, index }: { story: typeof stories[0]; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const isLeft = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`relative flex items-center mb-16 md:mb-24 ${
        isLeft ? "md:flex-row" : "md:flex-row-reverse"
      } flex-col`}
    >
      {/* Content */}
      <div
        className={`md:w-5/12 w-full transition-all duration-[1.2s] ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        } ${isLeft ? "md:text-right md:pr-12" : "md:text-left md:pl-12"} text-center`}
      >
        <p className="font-body text-xs tracking-[0.2em] uppercase text-gold mb-2">
          {story.date}
        </p>
        <h3 className="font-display italic text-2xl md:text-3xl mb-4">{story.title}</h3>
        <p className="body-text text-sm leading-relaxed">{story.text}</p>
      </div>

      {/* Center dot */}
      <div className="md:w-2/12 flex justify-center my-6 md:my-0 z-10">
        <div
          className={`w-10 h-10 rounded-full bg-ivory gold-border flex items-center justify-center transition-all duration-[1s] ${
            visible ? "scale-100 opacity-100" : "scale-0 opacity-0"
          }`}
        >
          <Heart className="w-4 h-4 text-gold fill-gold" />
        </div>
      </div>

      {/* Spacer */}
      <div className="md:w-5/12 hidden md:block" />
    </div>
  );
};

export default LoveStory;
