import HeartCanvas from "@/components/HeartCanvas";
import ValentineCard from "@/components/ValentineCard";

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden">
      <HeartCanvas />

      <div className="relative z-10 text-center mb-8 md:mb-12 animate-fade-in px-4">
        <h1 className="text-4xl sm:text-6xl md:text-8xl text-primary font-bold drop-shadow-lg mb-4">
          Happy Valentine Day Chhavu Babu
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-foreground/80 font-medium">
          A special moment made for you 🌹
        </p>
      </div>

      <ValentineCard />

      <footer className="fixed bottom-4 text-center z-10 w-full">
        <p className="text-foreground/60 text-sm">
          Made with ❤️ for Valentine's Day
        </p>
      </footer>
    </main>
  );
}
