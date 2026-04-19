import { useEffect, useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";

const MusicToggle = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const audio = new Audio("https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=relaxing-mountains-rivers-streams-running-water-18178.mp3");
    audio.loop = true;
    audio.volume = 0.35;
    audioRef.current = audio;
    audio.play().catch(() => {});
    return () => { audio.pause(); };
  }, []);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) { a.pause(); setPlaying(false); }
    else { a.play().then(() => setPlaying(true)).catch(() => {}); }
  };

  return (
    <Button
      onClick={toggle}
      variant="outline"
      size="icon"
      className="fixed top-5 right-5 z-50 rounded-full h-12 w-12 bg-card/70 backdrop-blur-md border-primary/30 shadow-soft hover:bg-card/90"
      aria-label={playing ? "Mute music" : "Play music"}
    >
      {playing ? <Music className="h-5 w-5 text-primary animate-breathe" /> : <VolumeX className="h-5 w-5 text-muted-foreground" />}
    </Button>
  );
};

export default MusicToggle;
