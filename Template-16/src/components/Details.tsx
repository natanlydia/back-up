import { motion } from "framer-motion";

const details = [
  { label: "The Date", main: "Saturday", sub: "June 14, 2026" },
  { label: "The Ceremony", main: "4:00 PM", sub: "Holy Trinity Church" },
  { label: "The Reception", main: "Sheraton Addis", sub: "Dinner & Dancing 7PM" },
];

export function Details() {
  return (
    <section className="relative py-24 px-6">
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-gold mb-3">A Sacred Celebration</p>
        <h2 className="font-display text-5xl md:text-6xl text-gradient-royal mb-16">When & Where</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {details.map((d, i) => (
            <motion.div
              key={d.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              className="relative rounded-3xl bg-card/70 backdrop-blur-md p-8 shadow-soft ring-1 ring-gold/30 hover:ring-gold/60 transition-all hover:-translate-y-1"
            >
              <div className="absolute top-3 left-1/2 -translate-x-1/2 h-1 w-12 rounded-full bg-gradient-gold" />
              <p className="text-[10px] uppercase tracking-[0.4em] text-gold mt-4 mb-3">{d.label}</p>
              <h3 className="font-script text-4xl text-gradient-royal mb-1">{d.main}</h3>
              <p className="font-display text-lg text-foreground/70">{d.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
