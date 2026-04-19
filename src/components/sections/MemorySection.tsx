
import m1 from "@/assets/WhatsApp Image 2026-04-20 at 4.09.07 AM (1).jpeg"
import m3 from "@/assets/WhatsApp Image 2026-04-20 at 4.09.07 AM (2).jpeg"
// import m3 from "@/assets/WhatsApp Image 2026-04-20 at 4.09.07 AM (3).jpeg"
import m2 from "@/assets/WhatsApp Image 2026-04-20 at 4.09.07 AM.jpeg"
// import m2 from "@/assets/m5.jpeg"

const memories = [
  { src: m1, caption: "wahh bahut achi lagti ho 👌", note: "ati sundar" },
  { src: m2, caption: "kya gazab ka glow hai 🤌", note: "red suits you" },
  { src: m3, caption: "nazar na lag jaaye 🤞🧿", note: "crazzyyyyy" },
];

const MemorySection = () => {
  return (
    <section className="relative min-h-screen px-6 py-20 bg-gradient-meadow">
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-16">
          <p className="font-script text-3xl text-primary mb-2">memory lane</p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground/90 text-balance">
            everything we should do is for this smile of yours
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
