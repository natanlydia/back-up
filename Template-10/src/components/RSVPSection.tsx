import { useState } from "react";
import goldDivider from "@/assets/gold-divider.png";
import goldCross from "@/assets/gold-cross.png";
import { toast } from "sonner";
import { checkInInvitation, getInvitationCodeFromUrl, type InvitationData } from "@/lib/invitation";

type RSVPSectionProps = {
  invitation: InvitationData;
};

const RSVPSection = ({ invitation }: RSVPSectionProps) => {
  const [response, setResponse] = useState<"accept" | "decline" | null>(null);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async () => {
    const code = getInvitationCodeFromUrl();

    if (response === "accept" && code) {
      try {
        await checkInInvitation(code);
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Unable to confirm attendance.");
        return;
      }
    }

    setSubmitted(true);
    if (response === "accept") {
      toast.success("We can't wait to celebrate with you!");
    } else {
      toast("We'll miss you, but we understand.");
    }
  };

  return (
    <section className="bg-ivory py-20 px-6 relative">
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: "repeating-linear-gradient(45deg, hsl(var(--gold)) 0, hsl(var(--gold)) 1px, transparent 0, transparent 50%)",
        backgroundSize: "20px 20px",
      }} />

      <div className="relative z-10 max-w-lg mx-auto text-center">
        <img src={goldCross} alt="" loading="lazy" width={50} height={50} className="mx-auto mb-6 opacity-60" />

        <p className="font-cinzel text-xs md:text-sm tracking-[0.5em] uppercase text-burgundy mb-4">
          Kindly Respond
        </p>
        <h2 className="font-royal text-2xl md:text-3xl text-gold mb-2">RSVP</h2>
        <p className="font-body text-lg text-muted-foreground italic mb-8">
          Invitation code {invitation.uniqueCode} is already attached to this RSVP
        </p>

        <img src={goldDivider} alt="" loading="lazy" width={200} height={40} className="mx-auto mb-10 w-[180px]" />

        {!submitted ? (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setResponse("accept")}
                className={`px-8 py-4 rounded-lg font-cinzel text-sm tracking-[0.2em] uppercase transition-all duration-300 border-2 ${
                  response === "accept"
                    ? "bg-burgundy border-burgundy text-ivory shadow-royal"
                    : "border-gold text-gold hover:bg-gold/10"
                }`}
              >
                I Would Love to Join
              </button>
              <button
                onClick={() => setResponse("decline")}
                className={`px-8 py-4 rounded-lg font-cinzel text-sm tracking-[0.2em] uppercase transition-all duration-300 border-2 ${
                  response === "decline"
                    ? "bg-muted border-muted-foreground text-foreground"
                    : "border-muted-foreground/40 text-muted-foreground hover:border-muted-foreground"
                }`}
              >
                Regretfully Decline
              </button>
            </div>

            <div className="space-y-3 animate-fade-up">
              <p className="font-body text-sm text-muted-foreground italic">
                Leave a message for the bride &amp; groom (Optional)
              </p>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your heartfelt words..."
                rows={4}
                className="w-full p-4 rounded-lg bg-ivory-dark border-2 border-gold/30 focus:border-gold focus:outline-none font-body text-base text-foreground placeholder:text-muted-foreground/50 resize-none transition-colors"
              />
              {response && (
                <button
                  onClick={handleSubmit}
                  className="gradient-gold px-10 py-3 rounded-lg font-cinzel text-sm tracking-[0.2em] uppercase text-ivory shadow-gold hover:opacity-90 transition-opacity"
                >
                  Send Response
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-4 animate-fade-up">
            <p className="font-script text-4xl text-gold">Thank You!</p>
            <p className="font-body text-lg text-foreground">
              {response === "accept"
                ? "We are overjoyed that you will be joining us."
                : "We understand and we will miss you dearly."}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default RSVPSection;
