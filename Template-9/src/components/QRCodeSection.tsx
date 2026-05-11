import { useEffect, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { FloatingHearts, FloralDivider } from "./WeddingDecorations";
import type { InvitationData } from "@/lib/invitation";

type QRCodeSectionProps = {
  invitation: InvitationData;
};

const QRCodeSection = ({ invitation }: QRCodeSectionProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    }, { threshold: 0.2 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="wedding-section relative" ref={ref} id="qr-ticket">
      <FloatingHearts count={4} />

      <div
        className={`max-w-sm mx-auto text-center transition-all duration-[1.5s] relative z-10 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-4">Your Entry Ticket</p>
        <h2 className="section-heading mb-4">Wedding QR Pass</h2>
        <FloralDivider className="mb-10" />

        <div className="rounded-lg p-8 md:p-10 shadow-[0_8px_40px_hsl(0_0%_0%/0.08)] border-2 border-gold/30" style={{ background: "linear-gradient(135deg, hsl(0 40% 92%), hsl(344 50% 95%), hsl(30 100% 97%))" }}>
          <div className="w-48 h-48 mx-auto bg-white rounded-md border-2 border-gold/30 flex items-center justify-center mb-6 p-3">
            <QRCodeSVG
              value={invitation.personalizedInvitationUrl}
              size={168}
              bgColor="transparent"
              fgColor="hsl(0, 69%, 17%)"
              level="M"
              includeMargin={false}
            />
          </div>

          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="h-px w-8 bg-gold/40" />
            <span className="text-gold text-xs">Love</span>
            <span className="h-px w-8 bg-gold/40" />
          </div>

          <p className="body-text text-sm leading-relaxed">
            Please bring this QR code with you to the venue.
            <br />
            <span className="text-burgundy font-body font-normal">
              Invitation Code: {invitation.uniqueCode}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default QRCodeSection;
