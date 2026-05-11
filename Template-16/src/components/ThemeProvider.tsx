import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type ThemeKey = "amethyst" | "champagne" | "pearl" | "rose";

export const themes: Record<ThemeKey, { name: string; desc: string; vars: Record<string, string> }> = {
  amethyst: {
    name: "Royal Amethyst",
    desc: "Soft purple & gold",
    vars: {
      "--primary": "oklch(0.45 0.13 305)",
      "--gold": "oklch(0.78 0.13 82)",
      "--gold-soft": "oklch(0.88 0.08 85)",
      "--royal": "oklch(0.45 0.13 305)",
      "--background": "oklch(0.985 0.012 80)",
      "--gradient-royal": "linear-gradient(135deg, oklch(0.55 0.14 305) 0%, oklch(0.78 0.13 82) 50%, oklch(0.9 0.05 20) 100%)",
      "--gradient-gold": "linear-gradient(135deg, oklch(0.85 0.12 85) 0%, oklch(0.7 0.14 70) 50%, oklch(0.85 0.12 85) 100%)",
      "--gradient-soft": "linear-gradient(180deg, oklch(0.985 0.012 80) 0%, oklch(0.95 0.04 60) 60%, oklch(0.92 0.06 305 / 0.4) 100%)",
    },
  },
  champagne: {
    name: "Champagne Bloom",
    desc: "Ivory & blush",
    vars: {
      "--primary": "oklch(0.4 0.08 30)",
      "--gold": "oklch(0.75 0.14 70)",
      "--gold-soft": "oklch(0.88 0.08 70)",
      "--royal": "oklch(0.55 0.12 25)",
      "--background": "oklch(0.985 0.015 70)",
      "--gradient-royal": "linear-gradient(135deg, oklch(0.6 0.12 25) 0%, oklch(0.78 0.13 70) 50%, oklch(0.92 0.05 30) 100%)",
      "--gradient-gold": "linear-gradient(135deg, oklch(0.85 0.12 75) 0%, oklch(0.7 0.14 60) 50%, oklch(0.85 0.12 75) 100%)",
      "--gradient-soft": "linear-gradient(180deg, oklch(0.985 0.015 70) 0%, oklch(0.95 0.05 40) 60%, oklch(0.9 0.06 25 / 0.4) 100%)",
    },
  },
  pearl: {
    name: "Heavenly Pearl",
    desc: "White & soft blue",
    vars: {
      "--primary": "oklch(0.4 0.08 240)",
      "--gold": "oklch(0.78 0.13 82)",
      "--gold-soft": "oklch(0.88 0.08 85)",
      "--royal": "oklch(0.45 0.1 235)",
      "--background": "oklch(0.99 0.008 240)",
      "--gradient-royal": "linear-gradient(135deg, oklch(0.5 0.12 235) 0%, oklch(0.78 0.13 82) 50%, oklch(0.9 0.05 230) 100%)",
      "--gradient-gold": "linear-gradient(135deg, oklch(0.85 0.12 85) 0%, oklch(0.7 0.14 70) 50%, oklch(0.85 0.12 85) 100%)",
      "--gradient-soft": "linear-gradient(180deg, oklch(0.99 0.008 240) 0%, oklch(0.95 0.03 230) 60%, oklch(0.9 0.05 240 / 0.4) 100%)",
    },
  },
  rose: {
    name: "Sacred Rose",
    desc: "Burgundy & gold",
    vars: {
      "--primary": "oklch(0.35 0.14 18)",
      "--gold": "oklch(0.78 0.14 80)",
      "--gold-soft": "oklch(0.88 0.08 80)",
      "--royal": "oklch(0.4 0.16 20)",
      "--background": "oklch(0.98 0.012 50)",
      "--gradient-royal": "linear-gradient(135deg, oklch(0.4 0.16 20) 0%, oklch(0.65 0.18 30) 50%, oklch(0.85 0.12 80) 100%)",
      "--gradient-gold": "linear-gradient(135deg, oklch(0.85 0.13 80) 0%, oklch(0.7 0.15 65) 50%, oklch(0.85 0.13 80) 100%)",
      "--gradient-soft": "linear-gradient(180deg, oklch(0.98 0.012 50) 0%, oklch(0.94 0.05 30) 60%, oklch(0.88 0.1 20 / 0.4) 100%)",
    },
  },
};

const ThemeContext = createContext<{ theme: ThemeKey; setTheme: (t: ThemeKey) => void }>({
  theme: "amethyst",
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeKey>("amethyst");

  useEffect(() => {
    const root = document.documentElement;
    const vars = themes[theme].vars;
    Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));
  }, [theme]);

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
