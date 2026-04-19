const traits = [
  { text: " kindness", color: "bg-rose/70" },
  { text: "the way you laugh", color: "bg-peach/70" },
  { text: " Golu Molu", color: "bg-lavender/70" },
  { text: " gentle Dil", color: "bg-mint/70" },
  { text: " curiosity", color: "bg-butter/70" },
  { text: "how you care for others", color: "bg-rose/70" },
  { text: " beautiful mind", color: "bg-lavender/70" },
   { text: " Smartness", color: "bg-mint/70" },
  { text: "the warmth you bring", color: "bg-peach/70" },
  { text: " courage", color: "bg-mint/70" }
 
];

const AdmireSection = () => {
  return (
    <section className="relative min-h-[100vh] px-6 py-24 bg-gradient-dream overflow-hidden">
      <div className="max-w-5xl mx-auto text-center">
        <p className="font-script text-3xl text-primary mb-2">why it is important </p>
        <h2 className="font-display text-4xl md:text-5xl text-foreground/90 mb-16 text-balance">
          a garden of reasons
        </h2>

        <div className="relative flex flex-wrap justify-center gap-5">
          {traits.map((t, i) => (
            <span
              key={i}
              className={`${t.color} backdrop-blur-sm px-7 py-4 rounded-full font-display text-xl md:text-2xl text-foreground shadow-soft animate-gentle-bob hover:scale-110 transition-soft cursor-default`}
              style={{
                animationDelay: `${i * 0.4}s`,
                animationDuration: `${4 + (i % 3)}s`,
              }}
            >
              {t.text}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdmireSection;
