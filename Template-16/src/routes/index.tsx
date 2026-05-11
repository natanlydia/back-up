import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { Scripture } from "@/components/Scripture";
import { Details } from "@/components/Details";
import { RSVP } from "@/components/RSVP";
import { CheckIn } from "@/components/CheckIn";
import { Butterflies } from "@/components/Butterflies";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemePicker } from "@/components/ThemePicker";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hasset & Henok — A Sacred Union · June 14, 2026" },
      { name: "description", content: "Join us in celebrating the holy matrimony of Hasset & Henok. A digital wedding invitation blessed with love, faith, and grace." },
      { property: "og:title", content: "Hasset & Henok — A Sacred Union" },
      { property: "og:description", content: "What God has joined together, let no one separate. June 14, 2026." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <ThemeProvider>
      <main className="relative">
        <Butterflies />
        <ThemePicker />
        <Hero />
        <Scripture />
        <Details />
        <RSVP />
        <CheckIn />
        <footer className="relative py-14 px-6 text-center">
          <div className="mx-auto h-px w-32 bg-gradient-gold mb-6" />
          <p className="text-2xl text-gold mb-2">✝</p>
          <p className="font-script text-4xl text-gradient-royal">Hasset & Henok</p>
          <p className="mt-2 text-xs uppercase tracking-[0.4em] text-gold">To God Be The Glory · Forever & Always</p>

          <div className="mx-auto mt-10 h-px w-24 bg-gold/30" />
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-sm text-foreground/70">
            <span className="font-display tracking-[0.3em] uppercase text-gold">WedAura</span>
            <span className="hidden sm:inline text-gold/50">·</span>
            <a href="mailto:wedaura@wed-aura.com" className="font-display hover:text-gold transition-colors">
              wedaura@wed-aura.com
            </a>
          </div>
          <p className="mt-3 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            Crafted with grace by WedAura
          </p>
        </footer>
        <Toaster position="top-center" />
      </main>
    </ThemeProvider>
  );
}
