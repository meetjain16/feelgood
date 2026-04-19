import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const uplifts = [
  "tomorrow holds something gentle for you 🌷",
  "you don't have to have it all figured out",
  "rest is productive too 💗",
  "your softness is a superpower",
  "the sun will warm you again, very soon ☀️",
  "you are growing, even when it's quiet",
  "you are deeply, deeply loved",
  "small steps still move you forward 🌱",
  "you make the world a kinder place",
];

const FutureSection = () => {
  const [msg, setMsg] = useState(uplifts[0]);
  const pick = () => {
    let next = msg;
    while (next === msg) next = uplifts[Math.floor(Math.random() * uplifts.length)];
    setMsg(next);
  };

  return (
    <section className="relative min-h-screen px-6 py-24 flex items-center bg-gradient-petals">
      <div className="max-w-3xl mx-auto text-center">
        <p className="font-script text-3xl text-primary-foreground/90 mb-2">about what's ahead</p>
        <h2 className="font-display text-4xl md:text-6xl text-primary-foreground mb-8 text-balance leading-tight">
          the future is so much softer than today feels
        </h2>
        <p className="font-body text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-12 leading-relaxed">
          You're going to laugh again. You're going to wake up one morning and feel light. There are
          mornings, songs, hugs, and tiny ordinary joys waiting for you — I promise. 💌
        </p>

        <div className="bg-card/80 backdrop-blur-xl rounded-3xl p-8 md:p-10 shadow-petal border border-primary-foreground/30 mb-8">
          <p key={msg} className="font-display text-2xl md:text-3xl text-foreground text-balance animate-fade-up">
            {msg}
          </p>
        </div>

        <Button
          onClick={pick}
          size="lg"
          className="rounded-full h-14 px-8 bg-card text-primary hover:bg-card/90 shadow-soft hover:shadow-petal transition-soft hover:scale-105 font-medium text-base"
        >
          <Sparkles className="mr-2 h-5 w-5" />
          another little reminder
        </Button>

        <p className="mt-16 font-script text-2xl text-primary-foreground/95">
          with all my love, always 💗
        </p>
      </div>
    </section>
  );
};

export default FutureSection;
