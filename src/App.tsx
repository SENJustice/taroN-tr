import { useState } from 'react';
import LanguageSelector from './components/LanguageSelector';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ContentSection from './components/ContentSection';
import Footer from './components/Footer';

function App() {
  const [language, setLanguage] = useState<string | null>(null);
  const [showContent, setShowContent] = useState(false);

  const handleLanguageSelect = (lang: string) => {
    setLanguage(lang);
    setTimeout(() => setShowContent(true), 100);
  };

  if (!language) {
    return <LanguageSelector onLanguageSelect={handleLanguageSelect} />;
  }

  return (
    <div className={`transition-opacity duration-1200 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 animate-gradient-slow" />
        <div className="relative z-10">
          <Header />
        </div>
      </div>

      <HeroSection language={language} />

      <ContentSection language={language} />

      <Footer language={language} />
    </div>
  );
}

export default App;
