import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import cornerOrnament from "@/assets/corner-ornament.png";
import type { InvitationData } from "@/lib/invitation";

type QrTicketSectionProps = {
  invitation: InvitationData;
};

const QrTicketSection = ({ invitation }: QrTicketSectionProps) => {
  return (
    <section className="relative py-20 md:py-32 bg-emerald-deep overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-md mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" as const }}
          className="text-center mb-12"
        >
          <p className="font-display text-gold text-xs md:text-sm tracking-[0.5em] uppercase mb-3">
            Your Entry Pass
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-cream tracking-wide">
            Guest Ticket
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" as const }}
          className="relative bg-emerald-surface border border-gold/25 rounded-lg p-8 md:p-12 ornamental-shadow overflow-hidden"
        >
          <img src={cornerOrnament} alt="" className="absolute top-0 left-0 w-16 opacity-25" loading="lazy" width={800} height={800} />
          <img src={cornerOrnament} alt="" className="absolute top-0 right-0 w-16 opacity-25 -scale-x-100" loading="lazy" width={800} height={800} />
          <img src={cornerOrnament} alt="" className="absolute bottom-0 left-0 w-16 opacity-25 -scale-y-100" loading="lazy" width={800} height={800} />
          <img src={cornerOrnament} alt="" className="absolute bottom-0 right-0 w-16 opacity-25 -scale-x-100 -scale-y-100" loading="lazy" width={800} height={800} />

          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="w-full border-t border-dashed border-gold/20 mb-8" />

            <p className="font-display text-gold text-sm tracking-[0.3em] uppercase mb-1">
              Invitation Pass
            </p>
            <p className="font-display gold-text-gradient text-2xl md:text-3xl tracking-wider mb-1">
              {invitation.wedding.groomName} &amp; {invitation.wedding.brideName}
            </p>
            <p className="font-accent text-cream-muted text-sm mb-6">
              Unique code: {invitation.uniqueCode}
            </p>

            <div className="bg-cream/95 p-4 rounded-md mb-6">
              <QRCodeSVG
                value={invitation.personalizedInvitationUrl}
                size={140}
                bgColor="hsl(43, 50%, 92%)"
                fgColor="hsl(153, 60%, 8%)"
                level="M"
              />
            </div>

            <p className="font-accent text-cream/60 text-xs md:text-sm italic max-w-xs leading-relaxed">
              Please keep this QR code with you and present it upon arrival at the venue.
            </p>

            <div className="w-full border-t border-dashed border-gold/20 mt-8" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default QrTicketSection;
