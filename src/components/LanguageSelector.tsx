import { useState, useEffect } from 'react';
import { useClickSound } from '../hooks/useClickSound';

interface LanguageSelectorProps {
  onLanguageSelect: (lang: string) => void;
}

export default function LanguageSelector({ onLanguageSelect }: LanguageSelectorProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [selectedLang, setSelectedLang] = useState('');
  const { playClick } = useClickSound();

  const handleLanguageSelect = (lang: string) => {
    playClick();
    setSelectedLang(lang);
    setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => onLanguageSelect(lang), 700);
    }, 300);
  };

  if (!isVisible && selectedLang) {
    return null;
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 transition-opacity duration-700 ${
        selectedLang ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className={`text-center transform transition-all duration-700 ${
        selectedLang ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
      }`}>
        <h1 className="text-7xl font-serif mb-12 text-slate-50 drop-shadow-2xl" style={{ fontFamily: "'Playfair Display', serif", letterSpacing: '0.05em' }}>
          TARON
        </h1>
        <p className="text-lg text-slate-300 mb-8 font-light tracking-widest">Select Your Language</p>
        <div className="flex gap-8 justify-center">
          {[
            { code: 'en', label: 'ENG' },
            { code: 'ru', label: 'RU' },
            { code: 'tr', label: 'TR' }
          ].map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageSelect(lang.code)}
              className="px-8 py-4 text-2xl font-light border-2 border-slate-600 rounded-lg
                       hover:bg-slate-700 hover:border-slate-500 hover:shadow-2xl hover:shadow-slate-800
                       transition-all duration-500 transform hover:scale-105 hover:-translate-y-1
                       text-slate-100 bg-slate-800 bg-opacity-50 backdrop-blur-md"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
