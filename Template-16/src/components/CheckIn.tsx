import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { toast } from "sonner";

export function CheckIn() {
  return (
    <section className="relative py-24 px-6">
      <div className="mx-auto max-w-4xl">
        <div className="relative rounded-[2.5rem] bg-gradient-to-br from-ivory via-card to-champagne/40 p-8 md:p-14 shadow-elegant ring-1 ring-gold/40 overflow-hidden">
          {/* Decorative corners */}
          <div className="absolute top-0 left-0 h-24 w-24 border-t-2 border-l-2 border-gold/50 rounded-tl-[2.5rem]" />
          <div className="absolute bottom-0 right-0 h-24 w-24 border-b-2 border-r-2 border-gold/50 rounded-br-[2.5rem]" />

          <div className="grid md:grid-cols-2 gap-10 items-center relative">
            <div className="text-center md:text-left">
              <p className="text-xs uppercase tracking-[0.4em] text-gold mb-3">Guest Pass</p>
              <h2 className="font-display text-4xl md:text-5xl text-gradient-royal mb-4">Your Sacred Invitation</h2>
              <p className="font-display italic text-foreground/70 mb-6">
                Present this code at the entrance. Our angels will be waiting to welcome you.
              </p>
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => toast.success("Welcome, beloved guest 🤍")}
                className="inline-flex items-center gap-3 rounded-full bg-gradient-royal px-8 py-4 font-display text-base uppercase tracking-[0.25em] text-primary-foreground shadow-elegant transition-all"
              >
                <span className="h-2 w-2 rounded-full bg-gold animate-shimmer" />
                Check In
              </motion.button>
            </div>

            <div className="flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative rounded-2xl bg-ivory p-6 shadow-gold ring-1 ring-gold/40"
              >
                <QRCodeSVG
                  value="https://wedding.hassetandhenok.love/checkin"
                  size={200}
                  bgColor="transparent"
                  fgColor="oklch(0.45 0.13 305)"
                  level="H"
                />
                <p className="mt-4 text-center font-script text-2xl text-gradient-gold">HH · 2026</p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
