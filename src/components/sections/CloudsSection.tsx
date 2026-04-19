import { useState } from "react";
import cloud from "@/assets/cloud.png";

const cloudMessages = [
  // "you are enough, exactly as you are",
  // "this shall too pass, like all things",
  // "someone is thinking of you right now",
  // "you are braver than you feel today",
  "soft days are coming 🌷",
  // "your story is far from over",
  "tum bilkul waise hi kaafi ho, jaise tum ho 💛",
"yeh waqt bhi nikal jayega… This shall too pass 🌸",
// "koi hai jo abhi bhi tumhe yaad kar raha hai… aur care karta hai 🤍",
"aaj tumhe shayad strong na lage… par tum ho 🫶",
// "thode soft, ache din bas aane hi wale hain 🌷",
"main hoon na… jab bhi lage sab heavy ho raha hai 🤍",
"tumhari kahani abhi khatam nahi hui hai… abhi bahut kuch baaki hai ✨"
];

const CloudsSection = () => {
  const [opened, setOpened] = useState<number | null>(null);

  return (
    <section className="relative min-h-[50vh] px-6 py-24 bg-gradient-sky overflow-hidden">
      <div className="max-w-5xl mx-auto text-center mb-16 relative z-10">
        <p className="font-script text-3xl text-primary mb-2">tap a cloud</p>
        <h2 className="font-display text-4xl md:text-5xl text-foreground/90 text-balance">
          little notes, hidden in the sky
        </h2>
      </div>

      <div className="relative max-w-5xl mx-auto h-[380px]">
        {cloudMessages.map((msg, i) => {
          const positions = [
            { top: '10%', left: '10%' },
            { top: '10%', left: '60%' },
            { top: '35%', left: '35%' },
            { top: '60%', left: '10%' },
            { top: '60%', left: '60%' },
            { top: '85%', left: '35%' },
          ];
          const isOpen = opened === i;
          return (
            <button
              key={i}
              onClick={() => setOpened(isOpen ? null : i)}
              className="absolute group focus:outline-none"
              style={{ top: positions[i].top, left: positions[i].left }}
              aria-label="open a note"
            >
              <div className="relative animate-drift-cloud" style={{ animationDelay: `${i * -3}s`, animationDuration: `${16 + i * 2}s` }}>
                <img src={cloud} alt="" className="w-40 md:w-56 transition-soft group-hover:scale-110" loading="lazy" />
                {isOpen && (
                  <div className="absolute inset-0 flex items-center justify-center p-6 animate-bubble-pop">
                    <p className="font-script text-lg md:text-xl text-foreground text-center leading-tight">
                      {msg}
                    </p>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default CloudsSection;
