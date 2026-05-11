import { QRCodeSVG } from "qrcode.react";
import goldDivider from "@/assets/gold-divider.png";
import type { InvitationData } from "@/lib/invitation";

type QRSectionProps = {
  invitation: InvitationData;
};

const QRSection = ({ invitation }: QRSectionProps) => {
  return (
    <section className="bg-burgundy py-20 px-6 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, hsl(var(--gold)) 0, hsl(var(--gold)) 1px, transparent 0, transparent 50%)",
          backgroundSize: "30px 30px",
        }}
      />

      <div className="relative z-10 max-w-lg mx-auto text-center">
        <p className="font-cinzel text-xs md:text-sm tracking-[0.5em] uppercase text-gold-light mb-4">
          Your Royal Entry
        </p>

        <h2 className="font-royal text-2xl md:text-3xl text-gold mb-4">Wedding Pass</h2>

        <img src={goldDivider} alt="" loading="lazy" width={200} height={40} className="mx-auto mb-8 w-[180px] opacity-60" />

        <div className="bg-ivory/95 rounded-2xl p-5 w-fit mx-auto shadow-royal">
          <QRCodeSVG value={invitation.personalizedInvitationUrl} size={168} bgColor="transparent" fgColor="hsl(345, 45%, 20%)" level="H" />
        </div>

        <div className="mt-8 space-y-3">
          <p className="font-script text-2xl md:text-3xl text-gold">Scan your invitation</p>
          <p className="font-body text-base md:text-lg text-ivory/90 leading-relaxed max-w-md mx-auto">
            This QR code is already linked to your invitation and unique access code.
          </p>
          <p className="font-body text-sm text-ivory/70 italic mt-4">
            Invitation Code: {invitation.uniqueCode}
          </p>
        </div>
      </div>
    </section>
  );
};

export default QRSection;
