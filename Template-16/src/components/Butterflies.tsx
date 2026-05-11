import butterfly from "@/assets/butterfly.png";

const positions = [
  { top: "12%", left: "6%", delay: "0s", size: 60 },
  { top: "30%", left: "88%", delay: "2s", size: 48 },
  { top: "65%", left: "4%", delay: "4s", size: 52 },
  { top: "80%", left: "85%", delay: "1s", size: 44 },
  { top: "45%", left: "92%", delay: "3s", size: 36 },
];

export function Butterflies() {
  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {positions.map((p, i) => (
        <img
          key={i}
          src={butterfly}
          alt=""
          aria-hidden
          className="absolute animate-butterfly opacity-80 drop-shadow-[0_4px_12px_rgba(212,165,116,0.4)]"
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
}
