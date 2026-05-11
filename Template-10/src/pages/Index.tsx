import { useEffect, useState } from "react";
import HeroSection from "@/components/HeroSection";
import GardenSection from "@/components/GardenSection";
import HeartfeltMessage from "@/components/HeartfeltMessage";
import QRSection from "@/components/QRSection";
import RSVPSection from "@/components/RSVPSection";
import LocationSection from "@/components/LocationSection";
import Footer from "@/components/Footer";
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
    <main className="overflow-x-hidden">
      <HeroSection />
      <GardenSection />
      <QRSection invitation={invitation} />
      <HeartfeltMessage />
      <RSVPSection invitation={invitation} />
      <LocationSection />
      <Footer />
    </main>
  );
};

export default Index;
