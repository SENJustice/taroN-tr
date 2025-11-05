interface FooterProps {
  language: string;
}

const translations = {
  en: {
    represents: "TARON represents freshness and modern luxury.",
    follow: "Follow us on Instagram for upcoming product launches.",
    crafted: "Crafted with passion. Designed to inspire."
  },
  ru: {
    represents: "TARON олицетворяет свежесть и современную роскошь.",
    follow: "Следите за нами в Instagram, чтобы узнавать о новых продуктах.",
    crafted: "Создано с страстью. Разработано для вдохновения."
  },
  tr: {
    represents: "TARON, tazelik ve modern lüksü temsil eder.",
    follow: "Yaklaşan ürün lansmanları için bizi Instagram'da takip edin.",
    crafted: "Tutkuyla üretildi. İlham vermek için tasarlandı."
  }
};

export default function Footer({ language }: FooterProps) {
  const text = translations[language as keyof typeof translations] || translations.en;

  return (
    <footer className="relative py-24 px-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 animate-gradient-slow" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 text-center md:text-left">
          <div className="transform hover:scale-105 hover:-translate-y-1 transition-all duration-500">
            <p
              className="text-lg text-slate-200 font-light leading-relaxed"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {text.represents}
            </p>
          </div>

          <div className="transform hover:scale-105 hover:-translate-y-1 transition-all duration-500">
            <p
              className="text-lg text-slate-200 font-light leading-relaxed"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {text.follow}
            </p>
          </div>

          <div className="transform hover:scale-105 hover:-translate-y-1 transition-all duration-500">
            <p
              className="text-lg text-slate-200 font-light leading-relaxed"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {text.crafted}
            </p>
          </div>
        </div>

        <div className="mt-20 text-center">
          <p
            className="text-4xl font-serif text-slate-100 mb-2"
            style={{ fontFamily: "'Playfair Display', serif", letterSpacing: '0.05em' }}
          >
            TARON
          </p>
          <p className="text-sm text-slate-500 font-light tracking-wide">
            © 2025 TARON. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
