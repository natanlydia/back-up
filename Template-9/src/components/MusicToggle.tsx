import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";

const MusicToggle = () => {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create a silent audio context as placeholder
    audioRef.current = new Audio();
    // Use a royalty-free romantic piano piece URL (placeholder)
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  const toggle = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setPlaying(!playing);
  };

  return (
    <button
      onClick={toggle}
      className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-ivory gold-border flex items-center justify-center transition-all duration-700 hover:gold-glow"
      aria-label={playing ? "Pause music" : "Play music"}
    >
      {playing ? (
        <Volume2 className="w-5 h-5 text-gold" />
      ) : (
        <VolumeX className="w-5 h-5 text-gold" />
      )}
    </button>
  );
};

export default MusicToggle;
