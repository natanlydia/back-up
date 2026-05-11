import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";
import cornerOrnament from "@/assets/corner-ornament.png";
import goldDivider from "@/assets/gold-divider.png";
import { checkInInvitation, getInvitationCodeFromUrl, type InvitationData } from "@/lib/invitation";

type RsvpSectionProps = {
  invitation: InvitationData;
};

const RsvpSection = ({ invitation }: RsvpSectionProps) => {
  const [attending, setAttending] = useState<"yes" | "no" | "">("");
  const [guests, setGuests] = useState("1");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = getInvitationCodeFromUrl();

    if (attending === "yes" && code) {
      try {
        await checkInInvitation(code);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to confirm attendance.");
        return;
      }
    }

    setError(null);
    setSubmitted(true);
  };

  return (
    <section className="relative py-20 md:py-32 bg-emerald-deep overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gold/5 blur-[150px] pointer-events-none" />

      <div className="max-w-xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" as const }}
          className="text-center mb-12"
        >
          <p className="font-display text-gold text-xs md:text-sm tracking-[0.5em] uppercase mb-3">
            Kindly Respond
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-cream tracking-wide">
            RSVP
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" as const }}
          className="relative bg-emerald-surface border border-gold/20 rounded-lg p-8 md:p-12 ornamental-shadow overflow-hidden"
        >
          <img src={cornerOrnament} alt="" className="absolute top-0 left-0 w-16 opacity-25" loading="lazy" width={800} height={800} />
          <img src={cornerOrnament} alt="" className="absolute top-0 right-0 w-16 opacity-25 -scale-x-100" loading="lazy" width={800} height={800} />
          <img src={cornerOrnament} alt="" className="absolute bottom-0 left-0 w-16 opacity-25 -scale-y-100" loading="lazy" width={800} height={800} />
          <img src={cornerOrnament} alt="" className="absolute bottom-0 right-0 w-16 opacity-25 -scale-x-100 -scale-y-100" loading="lazy" width={800} height={800} />

          <div className="relative z-10">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <CheckCircle className="w-14 h-14 text-gold mx-auto mb-6" />
                <p className="font-display text-gold-light text-2xl tracking-wide mb-3">
                  Thank You!
                </p>
                <p className="font-accent text-cream/70 text-base italic">
                  Your response has been received. We look forward to celebrating with you!
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <p className="font-accent text-cream/70 text-sm text-center italic">
                  This RSVP is already linked to invitation code {invitation.uniqueCode}.
                </p>

                <div>
                  <label className="font-display text-gold text-xs tracking-[0.3em] uppercase block mb-3">
                    Will You Be Attending?
                  </label>
                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setAttending("yes")}
                      className={`flex-1 py-3 rounded-md border font-display text-xs tracking-[0.2em] uppercase transition-all duration-300 ${
                        attending === "yes"
                          ? "border-gold bg-gold/20 text-gold"
                          : "border-gold/20 text-cream-muted hover:border-gold/40"
                      }`}
                    >
                      Joyfully Accept
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttending("no")}
                      className={`flex-1 py-3 rounded-md border font-display text-xs tracking-[0.2em] uppercase transition-all duration-300 ${
                        attending === "no"
                          ? "border-gold bg-gold/20 text-gold"
                          : "border-gold/20 text-cream-muted hover:border-gold/40"
                      }`}
                    >
                      Regretfully Decline
                    </button>
                  </div>
                </div>

                {attending === "yes" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    transition={{ duration: 0.3 }}
                  >
                    <label className="font-display text-gold text-xs tracking-[0.3em] uppercase block mb-2">
                      Number of Guests
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full bg-emerald-deep/60 border border-gold/20 rounded-md px-4 py-3 font-accent text-cream text-base focus:outline-none focus:border-gold/50 transition-colors"
                    >
                      {[1, 2, 3, 4, 5].map((count) => (
                        <option key={count} value={count} className="bg-emerald-deep text-cream">
                          {count} {count === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </select>
                  </motion.div>
                )}

                <div>
                  <label className="font-display text-gold text-xs tracking-[0.3em] uppercase block mb-2">
                    Message for the Couple{" "}
                    <span className="font-accent text-cream-muted/40 normal-case tracking-normal">
                      (optional)
                    </span>
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={3}
                    className="w-full bg-emerald-deep/60 border border-gold/20 rounded-md px-4 py-3 font-accent text-cream text-base placeholder:text-cream-muted/40 focus:outline-none focus:border-gold/50 transition-colors resize-none"
                    placeholder="Write a heartfelt note..."
                  />
                </div>

                <img src={goldDivider} alt="" className="w-24 mx-auto opacity-40" loading="lazy" width={1024} height={512} />

                <button
                  type="submit"
                  disabled={!attending}
                  className="w-full flex items-center justify-center gap-3 py-4 rounded-md border border-gold/40 bg-gold/10 hover:bg-gold/20 disabled:opacity-30 disabled:hover:bg-gold/10 transition-all duration-300"
                >
                  <Send className="w-4 h-4 text-gold" />
                  <span className="font-display text-gold text-xs tracking-[0.3em] uppercase">
                    Send Response
                  </span>
                </button>

                {error && <p className="font-accent text-center text-sm text-rose-200">{error}</p>}
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default RsvpSection;
