import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

interface HeroSectionProps {
  language: string;
}

const translations = {
  en: {
    discover: "Discover TARON",
    subtitle: "A blend of elegance, purity, and unforgettable fragrance.",
    inspired: "Inspired by nature. Designed for you."
  },
  ru: {
    discover: "Откройте TARON",
    subtitle: "Сочетание элегантности, чистоты и незабываемого аромата.",
    inspired: "Вдохновлено природой. Создано для вас."
  },
  tr: {
    discover: "TARON'u Keşfedin",
    subtitle: "Zarafet, saflık ve unutulmaz kokunun birleşimi.",
    inspired: "Doğadan ilham alınmış. Sizin için tasarlanmış."
  }
};

export default function HeroSection({ language }: HeroSectionProps) {
  const [isVisible, setIsVisible] = useState(false);
  const text = translations[language as keyof typeof translations] || translations.en;

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 200);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-800 to-slate-900 animate-gradient-slow" />

      <div className="absolute inset-0 overflow-hidden">
        {[...Array(25)].map((_, i) => (
          <Sparkles
            key={i}
            className="absolute text-slate-300 opacity-30 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${8 + Math.random() * 8}s`,
            }}
            size={12 + Math.random() * 20}
          />
        ))}
      </div>

      <div
        className={`relative z-10 text-center max-w-4xl px-8 transition-all duration-1200 animate-motion-blur-in ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <h1
          className="text-6xl md:text-8xl font-serif text-slate-50 mb-8 drop-shadow-2xl animate-fade-in"
          style={{ fontFamily: "'Playfair Display', serif", letterSpacing: '0.03em' }}
        >
          {text.discover}
        </h1>
        <p
          className="text-2xl md:text-3xl text-slate-200 font-light mb-6 drop-shadow-lg animate-fade-in-delay-1 leading-relaxed"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {text.subtitle}
        </p>
        <p
          className="text-xl md:text-2xl text-slate-300 font-light drop-shadow-lg animate-fade-in-delay-2"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {text.inspired}
        </p>
      </div>
    </section>
  );
}
