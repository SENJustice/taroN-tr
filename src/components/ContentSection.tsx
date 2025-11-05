interface ContentSectionProps {
  language: string;
}

const translations = {
  en: [
    {
      title: "The Essence of TARON",
      content: "Every drop of TARON encapsulates the spirit of refined elegance. Crafted with the finest ingredients sourced from around the world, our fragrance is a testament to the art of perfumery. The opening notes dance with citrys brightness, while the heart reveals a symphony of floral accords that linger gracefully on the skin."
    },
    {
      title: "A Journey of Senses",
      content: "TARON is more than just a fragrance—it's an experience. From the moment you apply it, you're transported to a realm of sophistication and grace. The carefully balanced composition ensures longevity and depth, with each note revealing itself over time, creating a unique story that only you can tell."
    },
    {
      title: "Crafted with Purpose",
      content: "We believe that luxury should be accessible, and every bottle of TARON reflects our commitment to excellence. Our artisans work tirelessly to perfect each formula, ensuring that every spritz delivers an unforgettable olfactory experience. This is not just fragrance—this is art."
    },
    {
      title: "Nature's Inspiration",
      content: "Inspired by the serene beauty of nature, TARON captures the essence of untamed elegance. From blooming gardens to misty forests, our fragrance is a celebration of the natural world's most captivating scents, reimagined through the lens of modern luxury and sophistication."
    }
  ],
  ru: [
    {
      title: "Сущность TARON",
      content: "Каждая капля TARON воплощает дух утонченной элегантности. Созданная из лучших ингредиентов со всего мира, наша парфюмерная вода — свидетельство искусства парфюмерии. Первоначальные ноты танцуют с яркостью цитруса, а сердце раскрывает симфонию цветочных аккордов, которые изящно держатся на коже."
    },
    {
      title: "Путешествие ощущений",
      content: "TARON — это больше, чем просто парфюм — это опыт. С момента нанесения вы переноситесь в царство изысканности и грации. Тщательно сбалансированный состав обеспечивает долговечность и глубину, каждая нота раскрывается со временем, создавая уникальную историю, которую может рассказать только вы."
    },
    {
      title: "Создано с целью",
      content: "Мы верим, что роскошь должна быть доступной, и каждый флакон TARON отражает нашу приверженность совершенству. Наши мастера неустанно работают над совершенствованием каждой формулы, обеспечивая, что каждое распыление доставляет незабываемый парфюмерный опыт. Это не просто парфюм — это искусство."
    },
    {
      title: "Вдохновение природы",
      content: "Вдохновленный безмятежной красотой природы, TARON захватывает сущность необузданной элегантности. От цветущих садов до туманных лесов, наш парфюм — это празднование самых очаровательных запахов природного мира, переосмысленных сквозь призму современной роскоши и изысканности."
    }
  ],
  tr: [
    {
      title: "TARON'un Özü",
      content: "TARON'un her damlası ince zarafatin ruhunu kapsar. Dünyadan en iyi malzemelerle hazırlanan kokusu, parfümeri sanatının bir kanıtıdır. İlk notalar sitrusun parlaklığıyla dans ederken, kalp ciltte zarif bir şekilde korunan çiçek akordlarının bir simfonisini açığa çıkarır."
    },
    {
      title: "Duyuların Yolculuğu",
      content: "TARON sadece bir koku değil—bu bir deneyim. Uyguladığınız andan itibaren, kurallılık ve zarafet dünyasına taşınırsınız. Dikkatli bir şekilde dengeli bileşim, uzun ömürlülük ve derinlik sağlarken, her nota zaman içinde ortaya çıkarak yalnızca siz tarafından anlatılabilecek benzersiz bir hikaye oluşturur."
    },
    {
      title: "Amaçla Oluşturulan",
      content: "Lüksün erişilebilir olması gerektiğine inanıyoruz ve TARON'un her şişesi mükemmeliyete olan bağlılığımızı yansıtır. Sanatkarlarımız, her spreyin unutulmaz bir kokuşu deneyimi sunmasını sağlayarak her formülü mükemmelleştirmek için yorulmadan çalışır. Bu sadece koku değil—bu sanattır."
    },
    {
      title: "Doğanın İlhamı",
      content: "Doğanın huzurlu güzelliğinden ilham alan TARON, ehlileştirilmemiş zarafatin özünü yakalar. Açan bahçelerden sisli ormanlara kadar, kokusu, doğal dünyanın en büyüleyici kokularının modern lüks ve incelik mercekinden yeniden tasarlanmış bir kutlamasıdır."
    }
  ]
};

export default function ContentSection({ language }: ContentSectionProps) {
  const content = translations[language as keyof typeof translations] || translations.en;

  return (
    <section className="relative py-32 px-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 animate-gradient-slow" />

      <div className="relative z-10 max-w-5xl mx-auto">
        {content.map((section, index) => (
          <div
            key={index}
            className={`mb-24 transform transition-all duration-1000 animate-motion-blur-up`}
            style={{
              animationDelay: `${index * 0.2}s`,
              animationFillMode: 'both'
            }}
          >
            <div className={`${index % 2 === 0 ? 'text-left' : 'text-right'} md:text-left`}>
              <h2
                className="text-4xl md:text-5xl font-serif text-slate-100 mb-6 drop-shadow-lg"
                style={{ fontFamily: "'Playfair Display', serif", letterSpacing: '0.03em' }}
              >
                {section.title}
              </h2>
              <p
                className="text-lg md:text-xl text-slate-300 font-light leading-relaxed max-w-3xl"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {section.content}
              </p>
              <div className="mt-8 h-1 w-20 bg-gradient-to-r from-orange-400 to-transparent rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
