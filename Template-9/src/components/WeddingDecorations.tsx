
const FloralDivider = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center justify-center gap-4 py-2 ${className}`}>
    <svg width="100" height="30" viewBox="0 0 100 30" className="text-gold opacity-60">
      <path d="M0 15 Q12 2 25 15 Q38 28 50 15 Q62 2 75 15 Q88 28 100 15" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="25" cy="15" r="3" fill="currentColor" opacity="0.5" />
      <circle cx="75" cy="15" r="3" fill="currentColor" opacity="0.5" />
      <path d="M20 12 Q25 6 30 12 Q25 18 20 12Z" fill="currentColor" opacity="0.3" />
      <path d="M70 12 Q75 6 80 12 Q75 18 70 12Z" fill="currentColor" opacity="0.3" />
    </svg>
    <span className="text-gold text-xl">✿</span>
    <svg width="100" height="30" viewBox="0 0 100 30" className="text-gold opacity-60 scale-x-[-1]">
      <path d="M0 15 Q12 2 25 15 Q38 28 50 15 Q62 2 75 15 Q88 28 100 15" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="25" cy="15" r="3" fill="currentColor" opacity="0.5" />
      <circle cx="75" cy="15" r="3" fill="currentColor" opacity="0.5" />
      <path d="M20 12 Q25 6 30 12 Q25 18 20 12Z" fill="currentColor" opacity="0.3" />
      <path d="M70 12 Q75 6 80 12 Q75 18 70 12Z" fill="currentColor" opacity="0.3" />
    </svg>
  </div>
);

const FloatingHearts = ({ count = 6, className = "" }: { count?: number; className?: string }) => (
  <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}>
    {Array.from({ length: count }).map((_, i) => (
      <span
        key={i}
        className="absolute text-gold/10 select-none"
        style={{
          left: `${10 + (i * 80) / count}%`,
          top: `${15 + ((i * 37) % 70)}%`,
          fontSize: `${14 + (i % 3) * 8}px`,
          transform: `rotate(${-20 + (i * 15) % 40}deg)`,
        }}
      >
        ♥
      </span>
    ))}
  </div>
);

const CornerFloral = ({ position }: { position: "top-left" | "top-right" | "bottom-left" | "bottom-right" }) => {
  const posClass = {
    "top-left": "top-4 left-4",
    "top-right": "top-4 right-4 scale-x-[-1]",
    "bottom-left": "bottom-4 left-4 scale-y-[-1]",
    "bottom-right": "bottom-4 right-4 scale-x-[-1] scale-y-[-1]",
  }[position];

  return (
    <svg
      width="80"
      height="80"
      viewBox="0 0 80 80"
      className={`absolute ${posClass} text-gold/15 pointer-events-none`}
    >
      <path d="M5 75 Q5 40 20 25 Q35 10 50 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 70 Q15 50 30 35" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="20" cy="25" r="4" fill="currentColor" opacity="0.5" />
      <circle cx="50" cy="5" r="3" fill="currentColor" opacity="0.4" />
      <circle cx="35" cy="15" r="2.5" fill="currentColor" opacity="0.3" />
      {/* Leaf shapes */}
      <path d="M18 30 Q22 22 28 28 Q22 34 18 30Z" fill="currentColor" opacity="0.3" />
      <path d="M45 8 Q50 2 55 8 Q50 14 45 8Z" fill="currentColor" opacity="0.25" />
    </svg>
  );
};

const WeddingRings = ({ className = "" }: { className?: string }) => (
  <svg width="48" height="32" viewBox="0 0 48 32" className={`text-gold/30 ${className}`}>
    <circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="32" cy="16" r="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="16" cy="16" r="7" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
    <circle cx="32" cy="16" r="7" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
  </svg>
);

const VeilSwag = ({ className = "" }: { className?: string }) => (
  <svg width="100%" height="40" viewBox="0 0 400 40" preserveAspectRatio="none" className={`text-gold/10 ${className}`}>
    <path d="M0 0 Q100 35 200 15 Q300 -5 400 0" fill="none" stroke="currentColor" strokeWidth="1" />
    <path d="M0 5 Q100 40 200 20 Q300 0 400 5" fill="none" stroke="currentColor" strokeWidth="0.5" />
    {/* Small dots along the swag */}
    {[50, 100, 150, 200, 250, 300, 350].map(x => (
      <circle key={x} cx={x} cy={15 + Math.sin(x / 50) * 10} r="1.5" fill="currentColor" opacity="0.4" />
    ))}
  </svg>
);

export { FloralDivider, FloatingHearts, CornerFloral, WeddingRings, VeilSwag };
