import m1 from "@/assets/memory1.jpg";
import m2 from "@/assets/memory2.jpg";
import m3 from "@/assets/memory3.jpg";

const memories = [
  { src: m1, caption: "the sunny days we made together", note: "every laugh still echoes" },
  { src: m2, caption: "quiet mornings, warm cups", note: "you make ordinary things magical" },
  { src: m3, caption: "stars that watched over us", note: "the universe is softer with you in it" },
];

const MemorySection = () => {
  return (
    <section className="relative min-h-screen px-6 py-24 bg-gradient-meadow">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-16">
          <p className="font-script text-3xl text-primary mb-2">memory lane</p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground/90 text-balance">
            little moments I keep close
          </h2>
        </header>

        <div className="grid md:grid-cols-3 gap-8">
          {memories.map((m, i) => (
            <figure
              key={i}
              className="group relative rounded-3xl overflow-hidden bg-card shadow-soft hover:shadow-petal transition-soft hover:-translate-y-2"
              style={{ animationDelay: `${i * 200}ms` }}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={m.src}
                  alt={m.caption}
                  loading="lazy"
                  className="w-full h-full object-cover transition-soft group-hover:scale-105"
                />
              </div>
              <figcaption className="p-6 text-center bg-card">
                <p className="font-display text-lg text-foreground">{m.caption}</p>
                <p className="font-script text-xl text-primary mt-1">{m.note}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MemorySection;
