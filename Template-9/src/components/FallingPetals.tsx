import { useEffect, useRef } from "react";

const FallingPetals = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const createPetal = () => {
      const petal = document.createElement("div");
      const size = Math.random() * 12 + 6;
      const startX = Math.random() * 100;
      const duration = Math.random() * 8 + 10;
      const delay = Math.random() * 5;
      const type = Math.random() > 0.7 ? "bokeh" : "petal";

      if (type === "petal") {
        petal.style.cssText = `
          position: fixed;
          width: ${size}px;
          height: ${size}px;
          background: radial-gradient(ellipse, hsl(344 60% 80% / 0.7), hsl(344 60% 93% / 0.3));
          border-radius: 50% 0 50% 0;
          left: ${startX}vw;
          top: -20px;
          pointer-events: none;
          z-index: 50;
          animation: petalFall ${duration}s linear ${delay}s infinite;
        `;
      } else {
        petal.style.cssText = `
          position: fixed;
          width: ${size * 2}px;
          height: ${size * 2}px;
          background: radial-gradient(circle, hsl(43 76% 52% / 0.2), transparent);
          border-radius: 50%;
          left: ${startX}vw;
          top: ${Math.random() * 100}vh;
          pointer-events: none;
          z-index: 50;
          animation: bokehFloat ${duration * 1.5}s ease-in-out ${delay}s infinite;
        `;
      }

      container.appendChild(petal);
    };

    for (let i = 0; i < 20; i++) createPetal();

    return () => {
      while (container.firstChild) container.removeChild(container.firstChild);
    };
  }, []);

  return <div ref={containerRef} className="fixed inset-0 pointer-events-none z-50" />;
};

export default FallingPetals;
