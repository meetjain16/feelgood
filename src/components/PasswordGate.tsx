import { useState } from "react";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import floralBg from "@/assets/floral-bg.jpg";

const PASSWORD = "smile";
const PASSWORD1 = "muskaan";

const PasswordGate = ({ onUnlock }: { onUnlock: () => void }) => {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim().toLowerCase() === PASSWORD || value.trim().toLowerCase() === PASSWORD1) onUnlock();
    else { setError(true); setTimeout(() => setError(false), 1200); }
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center px-6"
      style={{
        backgroundImage: `url(${floralBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/10 to-background/40" />

      <form
        onSubmit={submit}
        className="relative z-20 w-full max-w-md text-center animate-fade-up"
      >
        <div className="inline-flex items-center justify-center mb-6 text-2xl font-bold animate-gentle-bob">
          {/* <Heart className="h-10 w-10 text-primary fill-primary/40" /> */}
          <h1>Hello Sunshine 🌟</h1>
        </div>
        <h1 className="font-display text-4xl md:text-5xl text-foreground mb-3 text-balance animate-shimmer-text">
          This is something just for you
        </h1>
        <p className="font-script text-3xl text-primary mb-10">🌸</p>

        <div className="bg-card/70 backdrop-blur-xl rounded-3xl p-8 shadow-petal border border-primary/20">
          <label className="block font-body text-sm text-muted-foreground mb-3 tracking-wide">
            whisper the secret word
          </label>
          <Input
            type="password"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="•••••••"
            className={`text-center text-lg h-14 rounded-2xl bg-background/80 border-primary/30 focus-visible:ring-primary transition-soft ${error ? "border-destructive animate-pulse" : ""}`}
            autoFocus
          />
          <Button
            type="submit"
            className="w-full mt-5 h-12 rounded-2xl bg-gradient-petals text-primary-foreground font-medium tracking-wide shadow-soft hover:shadow-petal transition-soft hover:scale-[1.02]"
          >
            Open with love
          </Button>
          {error && (
            <p className="mt-3 text-sm text-destructive animate-fade-up">try again, gently 💗</p>
          )}
          <p className="mt-5 text-xs text-muted-foreground/80 italic">hint: woh jo aapke chehre par bahut achi lagti hai 🥰</p>
        </div>
      </form>
    </section>
  );
};

export default PasswordGate;
