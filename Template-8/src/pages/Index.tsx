import { useEffect, useState } from "react";
import ParticleBackground from "@/components/ParticleBackground";
import HeroSection from "@/components/HeroSection";
import CoupleScene from "@/components/CoupleScene";
import FloatingCard from "@/components/FloatingCard";
import QRSection from "@/components/QRSection";
import HorizontalScroll from "@/components/HorizontalScroll";
import RSVPSection from "@/components/RSVPSection";
import VenueSection from "@/components/VenueSection";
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
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <ParticleBackground />

      <div className="relative z-20">
        <HeroSection />
        <FloatingCard />
        <QRSection invitation={invitation} />
        <CoupleScene />
        <HorizontalScroll />
        <VenueSection />
        <RSVPSection invitation={invitation} />
        <DownloadSection />
        <footer className="pb-12 text-center">
          <a
            href="mailto:wedaura@wed-aura.com"
            className="font-display text-sm tracking-[0.2em] uppercase text-cream no-underline hover:opacity-80"
          >
            WedAura | wedaura@wed-aura.com
          </a>
        </footer>
      </div>
    </div>
  );
};

export default Index;
