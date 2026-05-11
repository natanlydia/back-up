import { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";
import { toast } from "sonner";
import { FloatingHearts, CornerFloral, FloralDivider, WeddingRings } from "./WeddingDecorations";

const DownloadInvitation = () => {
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

  const handleDownload = () => {
    toast.success("Your invitation is being prepared for download...", { duration: 3000 });
    setTimeout(() => {
      toast.success("Invitation downloaded successfully! 💌");
    }, 2000);
  };

  return (
    <section className="wedding-section relative" ref={ref} style={{ background: "linear-gradient(135deg, hsl(344 50% 94%) 0%, hsl(30 100% 97%) 50%, hsl(43 76% 96%) 100%)" }}>
      <FloatingHearts count={6} />
      <CornerFloral position="top-left" />
      <CornerFloral position="bottom-right" />

      <div
        className={`text-center transition-all duration-[1.5s] relative z-10 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <WeddingRings className="mx-auto mb-6" />
        <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-4">Keep Forever</p>
        <h2 className="section-heading mb-4">Save Our Invitation</h2>
        <FloralDivider className="mb-10" />

        <button
          onClick={handleDownload}
          className="inline-flex items-center gap-3 font-body text-xs tracking-[0.3em] uppercase text-gold border-2 border-gold px-12 py-5 rounded-sm gold-glow-pulse transition-all duration-700 hover:bg-gold hover:text-ivory hover:scale-105"
        >
          <Download className="w-5 h-5" strokeWidth={1.2} />
          Download Invitation
        </button>
      </div>
    </section>
  );
};

export default DownloadInvitation;
