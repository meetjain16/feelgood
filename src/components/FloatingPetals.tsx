import petal from "@/assets/petal.png";

const FloatingPetals = ({ count = 14 }: { count?: number }) => {
  const petals = Array.from({ length: count });
  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden>
      {petals.map((_, i) => {
        const size = 18 + Math.random() * 36;
        const left = Math.random() * 100;
        const duration = 14 + Math.random() * 16;
        const delay = -Math.random() * duration;
        return (
          <img
            key={i}
            src={petal}
            alt=""
            className="absolute animate-float-petal opacity-80"
            style={{
              left: `${left}%`,
              width: `${size}px`,
              height: `${size}px`,
              animationDuration: `${duration}s`,
              animationDelay: `${delay}s`,
              filter: "drop-shadow(0 4px 8px hsl(340 60% 75% / 0.3))",
            }}
          />
        );
      })}
    </div>
  );
};

export default FloatingPetals;
