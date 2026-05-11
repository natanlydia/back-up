import { useState, useRef, useEffect } from "react";
import { checkInInvitation, getInvitationCodeFromUrl, type InvitationData } from "@/lib/invitation";

type RSVPSectionProps = {
  invitation: InvitationData;
};

const RSVPSection = ({ invitation }: RSVPSectionProps) => {
  const [attendance, setAttendance] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    }, { threshold: 0.2 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = getInvitationCodeFromUrl();

    if (attendance?.startsWith("Yes") && code) {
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

  if (submitted) {
    return (
      <section className="py-24 flex items-center justify-center px-6">
        <div className="glass-card rounded-2xl p-12 max-w-md w-full text-center animate-fade-up">
          <p className="font-script text-3xl text-gold mb-4">Thank You</p>
          <p className="font-body text-muted-foreground">
            We&apos;ve received your response. We can&apos;t wait to celebrate with you!
          </p>
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} className="py-24 flex items-center justify-center px-6">
      <div
        className={`rounded-2xl p-10 md:p-14 max-w-md w-full transition-all duration-[1200ms] ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
        style={{
          background: "linear-gradient(135deg, rgba(140,60,80,0.1), rgba(210,170,120,0.05))",
          backdropFilter: "blur(20px)",
          border: "1px solid hsl(var(--border))",
          boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
        }}
      >
        <div className="text-center mb-8">
          <p className="font-script text-2xl text-gold-light mb-1">Respond</p>
          <h2 className="font-display text-2xl md:text-3xl text-cream text-glow-warm">RSVP</h2>
          <p className="font-body text-sm text-muted-foreground mt-2">
            Your RSVP is linked to invitation code {invitation.uniqueCode}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block font-body text-xs tracking-widest uppercase text-muted-foreground mb-3">
              Will you attend?
            </label>
            <div className="flex gap-4">
              {["Yes, I'll be there", "Sorry, I can't"].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setAttendance(option)}
                  className={`flex-1 py-3 px-4 rounded-lg font-body text-sm border transition-all duration-300 ${
                    attendance === option
                      ? "text-foreground border-gold bg-gold/10"
                      : "text-muted-foreground border-border hover:border-gold/40"
                  }`}
                >
                  {option.split(",")[0]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-body text-xs tracking-widest uppercase text-muted-foreground mb-2">
              Message for the couple
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
              className="neon-input resize-none"
              placeholder="Share your wishes..."
            />
          </div>

          <button type="submit" disabled={!attendance} className="w-full gradient-btn py-4 rounded-lg font-display text-sm tracking-widest uppercase disabled:opacity-50">
            Send Response
          </button>

          {error && <p className="font-body text-sm text-rose-300 text-center">{error}</p>}
        </form>
      </div>
    </section>
  );
};

export default RSVPSection;
