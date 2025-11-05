import { Instagram, MessageCircle } from 'lucide-react';
import { useClickSound } from '../hooks/useClickSound';

const PHONE_NUMBER = '+90 553 117 65 39'; // EDIT THIS LINE: Replace +90 with your actual WhatsApp number (e.g., +90123456789)

export default function Header() {
  const { playClick } = useClickSound();

  const handleClick = () => {
    playClick();
  };

  return (
    <header className="w-full py-6 px-8 flex justify-between items-center relative z-10">
      <div className="text-4xl font-serif text-slate-100" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, letterSpacing: '0.05em' }}>
        TARON
      </div>

      <div className="flex items-center gap-8">
        <a
          href={`https://wa.me/${PHONE_NUMBER.replace(/\D/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleClick}
          className="flex items-center gap-3 group transition-all duration-500"
        >
          <MessageCircle
            className="w-6 h-6 text-green-400 group-hover:scale-125 transition-all duration-500
                       group-hover:drop-shadow-[0_0_12px_rgba(74,222,128,0.8)]"
          />
          <span
            className="text-xl text-green-400 font-medium group-hover:text-green-300
                       transition-all duration-500 group-hover:drop-shadow-[0_0_10px_rgba(74,222,128,0.6)]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {PHONE_NUMBER}
          </span>
        </a>

        <a
          href="https://www.instagram.com/taronoffc"
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleClick}
          className="flex items-center gap-3 group transition-all duration-500"
        >
          <Instagram
            className="w-6 h-6 text-orange-400 group-hover:scale-125 transition-all duration-500
                       group-hover:drop-shadow-[0_0_12px_rgba(251,146,60,0.8)]"
          />
          <span
            className="text-xl text-orange-400 font-medium group-hover:text-orange-300
                       transition-all duration-500 group-hover:drop-shadow-[0_0_10px_rgba(251,146,60,0.6)]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            TaroN
          </span>
        </a>
      </div>
    </header>
  );
}
