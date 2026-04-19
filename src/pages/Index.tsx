import { useEffect, useState } from "react";
import PasswordGate from "@/components/PasswordGate";
import FloatingPetals from "@/components/FloatingPetals";
import MusicToggle from "@/components/MusicToggle";
import MessageSection from "@/components/sections/MessageSection";
import MemorySection from "@/components/sections/MemorySection";
import AdmireSection from "@/components/sections/AdmireSection";
import CloudsSection from "@/components/sections/CloudsSection";
import FutureSection from "@/components/sections/FutureSection";

const Index = () => {
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    document.title = unlocked ? "A garden, just for you 🌸" : "Something gentle awaits 🌸";
    const meta = document.querySelector('meta[name="description"]');
    const desc = "A soft, comforting little garden of memories, kind words, and reminders — made just for you.";
    if (meta) meta.setAttribute("content", desc);
    else {
      const m = document.createElement("meta");
      m.name = "description"; m.content = desc;
      document.head.appendChild(m);
    }
  }, [unlocked]);

  if (!unlocked) {
    return (
      <main>
        <FloatingPetals count={10} />
        <PasswordGate onUnlock={() => setUnlocked(true)} />
      </main>
    );
  }

  return (
    <main className="relative animate-fade-up">
      <FloatingPetals count={16} />
      <MusicToggle />
      <MessageSection />
      <MemorySection />
      <AdmireSection />
      <CloudsSection />
      <FutureSection />
    </main>
  );
};

export default Index;
