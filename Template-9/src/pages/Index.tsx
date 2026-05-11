import { useEffect, useState } from "react";
import HeroSection from "@/components/HeroSection";
import InvitationCard from "@/components/InvitationCard";
import QRCodeSection from "@/components/QRCodeSection";
import RSVPSection from "@/components/RSVPSection";
import LoveStory from "@/components/LoveStory";
import EventDetails from "@/components/EventDetails";
import VenueSection from "@/components/VenueSection";
import DownloadInvitation from "@/components/DownloadInvitation";
import FallingPetals from "@/components/FallingPetals";
import MusicToggle from "@/components/MusicToggle";
import ThemePicker from "@/components/ThemePicker";
import { FloralDivider } from "@/components/WeddingDecorations";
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
    <div className="relative overflow-hidden">
      <FallingPetals />
      <MusicToggle />
      <ThemePicker />
      <HeroSection />
      <InvitationCard />
      <FloralDivider className="py-4" />
      <QRCodeSection invitation={invitation} />
      <FloralDivider className="py-4" />
      <RSVPSection invitation={invitation} />
      <FloralDivider className="py-4" />
      <LoveStory />
      <FloralDivider className="py-4" />
      <EventDetails />
      <FloralDivider className="py-4" />
      <VenueSection />
      <FloralDivider className="py-4" />
      <DownloadInvitation />
      <footer className="py-10 text-center relative">
        <a
          href="mailto:wedaura@wed-aura.com"
          className="font-body text-xs tracking-[0.2em] uppercase text-burgundy-light no-underline hover:opacity-80"
        >
          WedAura | wedaura@wed-aura.com
        </a>
      </footer>
    </div>
  );
};

export default Index;
