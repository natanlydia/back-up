import { useState } from "react";
import { motion } from "framer-motion";
import { Download, Loader2 } from "lucide-react";
import goldDivider from "@/assets/gold-divider.png";

const DownloadSection = () => {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const html2canvas = (await import("html2canvas")).default;
      const element = document.getElementById("invitation-root");
      if (!element) return;

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: null,
        windowWidth: 1200,
      });

      const link = document.createElement("a");
      link.download = "Amina-Ibrahim-Wedding-Invitation.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (err) {
      console.error("Download failed:", err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <section className="relative py-20 md:py-28 bg-emerald-light/30">
      <div className="max-w-lg mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" as const }}
          className="space-y-6"
        >
          <img src={goldDivider} alt="" className="w-28 mx-auto opacity-50" loading="lazy" width={1024} height={512} />

          <p className="font-display text-gold text-xs tracking-[0.5em] uppercase">
            Save This Moment
          </p>
          <p className="font-accent text-cream/60 text-sm italic">
            Download this invitation as a keepsake to treasure forever
          </p>

          <button
            onClick={handleDownload}
            disabled={downloading}
            className="inline-flex items-center gap-3 px-10 py-4 border border-gold/40 rounded-md bg-gold/10 hover:bg-gold/20 disabled:opacity-60 transition-all duration-300 group"
          >
            {downloading ? (
              <Loader2 className="w-5 h-5 text-gold animate-spin" />
            ) : (
              <Download className="w-5 h-5 text-gold group-hover:animate-float" />
            )}
            <span className="font-display text-gold text-xs tracking-[0.3em] uppercase">
              {downloading ? "Preparing..." : "Download Invitation"}
            </span>
          </button>

          <img src={goldDivider} alt="" className="w-28 mx-auto opacity-50 rotate-180" loading="lazy" width={1024} height={512} />
        </motion.div>
      </div>
    </section>
  );
};

export default DownloadSection;
