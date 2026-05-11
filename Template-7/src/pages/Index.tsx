import { useEffect, useState } from "react";
import IslamicPattern from "@/components/IslamicPattern";
import HeroSection from "@/components/HeroSection";
import QuranSection from "@/components/QuranSection";
import MessageCard from "@/components/MessageCard";
import EventsSection from "@/components/EventsSection";
import QrTicketSection from "@/components/QrTicketSection";
import DirectionsSection from "@/components/DirectionsSection";
import RsvpSection from "@/components/RsvpSection";
import BlessingSection from "@/components/BlessingSection";
import DownloadSection from "@/components/DownloadSection";
import {
  buildDemoInvitation,
  fetchPublicInvitation,
  getInvitationCodeFromUrl,
  type InvitationData,
} from "@/lib/invitation";

const Index = () => {
  const [invitation, setInvitation] = useState<InvitationData>(() => buildDemoInvitation());

  useEffect(() => {
    const code = getInvitationCodeFromUrl();
    if (!code) return;

    fetchPublicInvitation(code)
      .then(setInvitation)
      .catch(() => {
        setInvitation(buildDemoInvitation());
      });
  }, []);

  return (
    <div id="invitation-root" className="min-h-screen bg-emerald-deep relative">
      <IslamicPattern />
      <div className="relative z-10">
        <HeroSection />
        <QuranSection />
        <MessageCard />
        <EventsSection />
        <QrTicketSection invitation={invitation} />
        <DirectionsSection />
        <RsvpSection invitation={invitation} />
        <BlessingSection />
        <DownloadSection />
        <footer className="py-10 text-center text-cream/85">
          <a
            href="mailto:wedaura@wed-aura.com"
            className="font-display text-sm tracking-[0.2em] uppercase text-current no-underline hover:opacity-80"
          >
            WedAura | wedaura@wed-aura.com
          </a>
        </footer>
      </div>
    </div>
  );
};

export default Index;
