import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Palette, X } from "lucide-react";
import { themes, useTheme, type ThemeKey } from "./ThemeProvider";

const swatches: Record<ThemeKey, string> = {
  amethyst: "linear-gradient(135deg, oklch(0.55 0.14 305), oklch(0.78 0.13 82))",
  champagne: "linear-gradient(135deg, oklch(0.92 0.05 30), oklch(0.78 0.13 70))",
  pearl: "linear-gradient(135deg, oklch(0.9 0.05 230), oklch(0.78 0.13 82))",
  rose: "linear-gradient(135deg, oklch(0.4 0.16 20), oklch(0.85 0.12 80))",
};

export function ThemePicker() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-40 flex flex-col items-end gap-3">
      <motion.button
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="h-12 w-12 rounded-full bg-gradient-gold shadow-gold ring-1 ring-gold/60 flex items-center justify-center text-foreground"
        aria-label="Choose invitation theme"
      >
        {open ? <X size={20} /> : <Palette size={20} />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="rounded-2xl bg-card/90 backdrop-blur-xl ring-1 ring-gold/40 shadow-elegant p-3 flex flex-col gap-2"
          >
            <p className="text-[9px] uppercase tracking-[0.3em] text-gold text-center mb-1">Themes</p>
            {(Object.keys(themes) as ThemeKey[]).map((key) => (
              <motion.button
                key={key}
                onClick={() => setTheme(key)}
                whileHover={{ x: -4 }}
                className={`group flex items-center gap-3 rounded-xl pr-3 pl-1 py-1 transition-all ${
                  theme === key ? "bg-gold/15 ring-1 ring-gold/60" : "hover:bg-gold/10"
                }`}
                aria-label={themes[key].name}
              >
                <span
                  className="h-9 w-9 rounded-full ring-2 ring-white/60 shadow-soft shrink-0"
                  style={{ background: swatches[key] }}
                />
                <span className="text-left">
                  <span className="block font-display text-sm text-foreground leading-tight">{themes[key].name}</span>
                  <span className="block text-[10px] text-muted-foreground">{themes[key].desc}</span>
                </span>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
