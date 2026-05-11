import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

export function RSVP() {
  const [choice, setChoice] = useState<"accept" | "decline" | null>(null);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!choice) return toast.error("Please choose your response");
    setSent(true);
    toast.success(choice === "accept" ? "Joyfully received! 🤍" : "Thank you for your reply");
  };

  return (
    <section className="relative py-24 px-6">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-gold mb-3">Kindly Reply</p>
        <h2 className="font-display text-5xl md:text-6xl mb-4" style={{ color: "var(--royal)" }}>
          Will You Join Us?
        </h2>
        <p className="font-display italic text-foreground/70 mb-12">
          Your presence would be the greatest blessing on our sacred day.
        </p>

        <AnimatePresence mode="wait">
          {!sent ? (
            <motion.form
              key="form"
              onSubmit={submit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-3xl bg-card/70 backdrop-blur-md p-8 md:p-12 shadow-elegant ring-1 ring-gold/30"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <button
                  type="button"
                  onClick={() => setChoice("accept")}
                  className={`group relative overflow-hidden rounded-2xl px-6 py-5 font-display text-lg transition-all ${
                    choice === "accept"
                      ? "bg-gradient-royal text-primary-foreground shadow-elegant scale-[1.02]"
                      : "bg-ivory ring-1 ring-gold/40 text-primary hover:ring-gold hover:-translate-y-0.5"
                  }`}
                >
                  <span className="font-script text-2xl block leading-none mb-1">Joyfully</span>
                  Accepts
                </button>
                <button
                  type="button"
                  onClick={() => setChoice("decline")}
                  className={`group relative overflow-hidden rounded-2xl px-6 py-5 font-display text-lg transition-all ${
                    choice === "decline"
                      ? "bg-foreground/80 text-primary-foreground shadow-elegant scale-[1.02]"
                      : "bg-ivory ring-1 ring-gold/40 text-primary hover:ring-gold hover:-translate-y-0.5"
                  }`}
                >
                  <span className="font-script text-2xl block leading-none mb-1">Respectfully</span>
                  Declines
                </button>
              </div>

              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="A message or blessing for the couple (optional)"
                rows={3}
                className="w-full rounded-xl bg-ivory/80 border border-gold/30 px-5 py-3 mb-6 font-display focus:outline-none focus:ring-2 focus:ring-gold/60 resize-none"
              />

              <button
                type="submit"
                disabled={!choice}
                className="w-full rounded-xl bg-gradient-gold px-6 py-4 font-display text-lg uppercase tracking-[0.2em] text-foreground shadow-gold transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:translate-y-0"
              >
                Send With Love
              </button>
            </motion.form>
          ) : (
            <motion.div
              key="thanks"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-3xl bg-card/70 backdrop-blur-md p-12 shadow-elegant ring-1 ring-gold/40"
            >
              <div className="font-script text-6xl mb-4" style={{ color: "var(--royal)" }}>
                Thank You
              </div>
              <p className="font-display text-lg text-foreground/70">
                Your reply has been received with grace and gratitude.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
