import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type ThemeKey = "classic" | "midnight" | "garden" | "royal" | "rosegold";

interface ThemeColors {
  background: string;
  foreground: string;
  gold: string;
  goldLight: string;
  blush: string;
  ivory: string;
  burgundy: string;
  burgundyLight: string;
  accent: string;
  gradientHero: string;
  shadowGold: string;
  label: string;
  preview: string[]; // 3-4 color hex values for the preview swatch
}

export const themes: Record<ThemeKey, ThemeColors> = {
  classic: {
    background: "30 100% 98%",
    foreground: "0 69% 17%",
    gold: "43 76% 52%",
    goldLight: "43 76% 72%",
    blush: "344 60% 93%",
    ivory: "30 100% 98%",
    burgundy: "0 69% 17%",
    burgundyLight: "0 40% 35%",
    accent: "43 76% 52%",
    gradientHero: "radial-gradient(ellipse at center, hsl(344 60% 93% / 0.3) 0%, hsl(30 100% 98%) 70%)",
    shadowGold: "0 0 30px hsl(43 76% 52% / 0.3)",
    label: "Classic Romance",
    preview: ["#fffaf5", "#c9952c", "#561616", "#f2d4d0"],
  },
  midnight: {
    background: "220 30% 8%",
    foreground: "210 20% 90%",
    gold: "210 30% 70%",
    goldLight: "210 30% 80%",
    blush: "220 20% 18%",
    ivory: "220 25% 12%",
    burgundy: "210 20% 90%",
    burgundyLight: "210 15% 70%",
    accent: "210 30% 70%",
    gradientHero: "radial-gradient(ellipse at center, hsl(220 30% 18% / 0.5) 0%, hsl(220 30% 8%) 70%)",
    shadowGold: "0 0 30px hsl(210 30% 70% / 0.3)",
    label: "Midnight Elegance",
    preview: ["#111827", "#8baac4", "#d6dce4", "#1e293b"],
  },
  garden: {
    background: "60 30% 96%",
    foreground: "150 30% 15%",
    gold: "80 40% 45%",
    goldLight: "80 35% 65%",
    blush: "100 20% 90%",
    ivory: "60 30% 96%",
    burgundy: "150 30% 15%",
    burgundyLight: "150 20% 35%",
    accent: "80 40% 45%",
    gradientHero: "radial-gradient(ellipse at center, hsl(100 30% 88% / 0.4) 0%, hsl(60 30% 96%) 70%)",
    shadowGold: "0 0 30px hsl(80 40% 45% / 0.3)",
    label: "Garden Fresh",
    preview: ["#f7f5ee", "#6b8a3d", "#1a3a2a", "#dce8d0"],
  },
  royal: {
    background: "345 60% 12%",
    foreground: "0 0% 95%",
    gold: "43 76% 52%",
    goldLight: "43 76% 68%",
    blush: "345 40% 18%",
    ivory: "345 60% 12%",
    burgundy: "0 0% 95%",
    burgundyLight: "0 0% 75%",
    accent: "43 76% 52%",
    gradientHero: "radial-gradient(ellipse at center, hsl(345 50% 20% / 0.5) 0%, hsl(345 60% 12%) 70%)",
    shadowGold: "0 0 30px hsl(43 76% 52% / 0.4)",
    label: "Royal Burgundy",
    preview: ["#3a0f1e", "#c9952c", "#f2f2f2", "#5c1a2a"],
  },
  rosegold: {
    background: "350 40% 97%",
    foreground: "350 30% 20%",
    gold: "15 60% 60%",
    goldLight: "15 50% 75%",
    blush: "350 50% 93%",
    ivory: "350 40% 97%",
    burgundy: "350 30% 20%",
    burgundyLight: "350 20% 40%",
    accent: "15 60% 60%",
    gradientHero: "radial-gradient(ellipse at center, hsl(350 50% 93% / 0.4) 0%, hsl(350 40% 97%) 70%)",
    shadowGold: "0 0 30px hsl(15 60% 60% / 0.3)",
    label: "Blush & Rose Gold",
    preview: ["#faf0ee", "#cc8066", "#4a2020", "#f5d5d0"],
  },
};

interface ThemeContextType {
  theme: ThemeKey;
  setTheme: (t: ThemeKey) => void;
}

const ThemeContext = createContext<ThemeContextType>({ theme: "classic", setTheme: () => {} });

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<ThemeKey>("classic");

  useEffect(() => {
    const t = themes[theme];
    const root = document.documentElement;
    root.style.setProperty("--background", t.background);
    root.style.setProperty("--foreground", t.foreground);
    root.style.setProperty("--gold", t.gold);
    root.style.setProperty("--gold-light", t.goldLight);
    root.style.setProperty("--blush", t.blush);
    root.style.setProperty("--ivory", t.ivory);
    root.style.setProperty("--burgundy", t.burgundy);
    root.style.setProperty("--burgundy-light", t.burgundyLight);
    root.style.setProperty("--accent", t.accent);
    root.style.setProperty("--primary", t.burgundy);
    root.style.setProperty("--primary-foreground", t.ivory);
    root.style.setProperty("--card", t.ivory);
    root.style.setProperty("--card-foreground", t.burgundy);
    root.style.setProperty("--border", t.gold);
    root.style.setProperty("--ring", t.gold);
    root.style.setProperty("--secondary", t.blush);
    root.style.setProperty("--secondary-foreground", t.burgundy);
    root.style.setProperty("--muted", t.blush);
    root.style.setProperty("--muted-foreground", t.burgundyLight);
    root.style.setProperty("--gradient-hero", t.gradientHero);
    root.style.setProperty("--shadow-gold", t.shadowGold);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
