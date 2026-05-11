import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { FloatingHearts, FloralDivider, WeddingRings } from "./WeddingDecorations";
import { checkInInvitation, getInvitationCodeFromUrl, type InvitationData } from "@/lib/invitation";

type RSVPSectionProps = {
  invitation: InvitationData;
};

const RSVPSection = ({ invitation }: RSVPSectionProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [form, setForm] = useState({
    attending: true,
    message: "",
  });

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    }, { threshold: 0.2 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = getInvitationCodeFromUrl();

    if (form.attending && code) {
      try {
        await checkInInvitation(code);
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Unable to confirm attendance.");
        return;
      }
    }

    toast.success("Thank you for your response! We can't wait to celebrate with you.", {
      duration: 5000,
    });
  };

  return (
    <section className="wedding-section relative" ref={ref} id="rsvp" style={{ background: "linear-gradient(135deg, hsl(344 60% 95%) 0%, hsl(30 100% 97%) 30%, hsl(340 50% 93%) 60%, hsl(43 76% 95%) 100%)" }}>
      <FloatingHearts count={5} />

      <div className="text-center mb-8 relative z-10">
        <WeddingRings className="mx-auto mb-4" />
        <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-4">Kindly Respond</p>
        <h2 className="section-heading">RSVP</h2>
        <p className="font-body text-sm text-burgundy-light mt-3">
          This RSVP is linked to invitation code {invitation.uniqueCode}
        </p>
      </div>

      <FloralDivider className="mb-12" />

      <form
        onSubmit={handleSubmit}
        className={`max-w-md mx-auto space-y-8 transition-all duration-[1.5s] relative z-10 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => setForm({ ...form, attending: true })}
            className={`font-body text-xs tracking-[0.2em] uppercase px-6 py-3 rounded-sm border transition-all duration-500 ${
              form.attending
                ? "bg-gold text-ivory border-gold"
                : "border-gold/30 text-burgundy-light hover:border-gold"
            }`}
          >
            Joyfully Accept
          </button>
          <button
            type="button"
            onClick={() => setForm({ ...form, attending: false })}
            className={`font-body text-xs tracking-[0.2em] uppercase px-6 py-3 rounded-sm border transition-all duration-500 ${
              !form.attending
                ? "bg-gold text-ivory border-gold"
                : "border-gold/30 text-burgundy-light hover:border-gold"
            }`}
          >
            Regretfully Decline
          </button>
        </div>

        <div>
          <textarea
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="wedding-input resize-none"
            rows={3}
            placeholder="A message for the couple (optional)"
          />
        </div>

        <div className="text-center">
          <button
            type="submit"
            className="font-body text-xs tracking-[0.3em] uppercase text-gold border border-gold px-10 py-4 rounded-sm transition-all duration-500 hover:bg-gold hover:text-ivory"
          >
            Send Response
          </button>
        </div>
      </form>
    </section>
  );
};

export default RSVPSection;
