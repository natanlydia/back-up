import { useTheme, themes, ThemeKey } from "@/contexts/ThemeContext";
import { Palette, X } from "lucide-react";
import { useState } from "react";

const themeKeys: ThemeKey[] = ["classic", "midnight", "garden", "royal", "rosegold"];

const ThemePicker = () => {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Toggle button - always visible */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed right-0 top-1/2 -translate-y-1/2 z-50 bg-background/90 backdrop-blur-md border border-border rounded-l-lg p-3 shadow-lg transition-all duration-300 hover:pr-5"
        aria-label="Toggle theme picker"
      >
        <Palette className="w-5 h-5 text-foreground" />
      </button>

      {/* Sidebar panel */}
      <div
        className={`fixed right-0 top-0 h-full z-40 w-64 bg-background/95 backdrop-blur-xl border-l border-border shadow-2xl transition-transform duration-500 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 h-full flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-display text-lg italic">Themes</h3>
            <button onClick={() => setOpen(false)} className="p-1">
              <X className="w-4 h-4 text-foreground/60" />
            </button>
          </div>

          <div className="space-y-4 flex-1">
            {themeKeys.map((key) => {
              const t = themes[key];
              const isActive = theme === key;
              return (
                <button
                  key={key}
                  onClick={() => setTheme(key)}
                  className={`w-full text-left p-3 rounded-lg border-2 transition-all duration-300 ${
                    isActive
                      ? "border-foreground/40 shadow-md scale-[1.02]"
                      : "border-transparent hover:border-foreground/10"
                  }`}
                >
                  {/* Color swatches */}
                  <div className="flex gap-1.5 mb-2">
                    {t.preview.map((color, i) => (
                      <div
                        key={i}
                        className="w-6 h-6 rounded-full border border-black/10"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  <p className="font-body text-xs tracking-wider uppercase text-foreground/80">
                    {t.label}
                  </p>
                </button>
              );
            })}
          </div>

          <p className="font-body text-[10px] tracking-wider uppercase text-foreground/40 text-center mt-4">
            Choose your style
          </p>
        </div>
      </div>

      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/20 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
};

export default ThemePicker;
