import { useEffect, useState } from "react";

const lines = [
  "Hi, beautiful soul.",
  "I made this little place just for you -",
  "because the world feels heavy sometimes,",
  "and you deserve a corner full of softness.",
  "Take a deeppppp breath. You are so loved. 🌷",
];

const MessageSection = () => {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setShown((s) => Math.min(s + 1, lines.length)), 1100);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-24 bg-gradient-warm">
      <div className="max-w-2xl text-center space-y-6">
        {lines.map((line, i) => (
          <p
            key={i}
            className={`font-display text-2xl md:text-4xl text-foreground/90 text-balance transition-soft ${
              i < shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            {line}
          </p>
        ))}
      </div>
    </section>
  );
};

export default MessageSection;
