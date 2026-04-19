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
  const [currentSection, setCurrentSection] = useState(0);

  const goToNext = () => {
    setCurrentSection((prev) => (prev + 1) % 5);
  };

  const goToPrev = () => {
    setCurrentSection((prev) => (prev - 1 + 5) % 5);
  };

  useEffect(() => {
    document.title = unlocked ? "A garden, just for you 🌸" : "Something gentle awaits 🌸";
    const meta = document.querySelector('meta[name="description"]');
    const desc = "A soft, comforting little garden of memories, kind words, and reminders - made just for you.";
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

  const sections = [
    <MessageSection key="message" />,
    <MemorySection key="memory" />,
    <AdmireSection key="admire" />,
    <CloudsSection key="clouds" />,
    <FutureSection key="future" />
  ];

  return (
    <main className="relative animate-fade-up min-h-screen">
      <FloatingPetals count={16} />
      <MusicToggle />
      {sections[currentSection]}
      <div className="absolute bottom-12 left-12 right-8 flex justify-between">
        <button
          onClick={goToPrev}
          className="bg-primary text-primary-foreground px-4 py-2 rounded-full shadow-lg hover:bg-primary/90 transition-colors"
        >
          ← Back
        </button>
        <button
          onClick={goToNext}
          className="bg-primary text-primary-foreground px-4 py-2 rounded-full shadow-lg hover:bg-primary/90 transition-colors"
        >
          Next →
        </button>
      </div>
    </main>
  );
};

export default Index;
