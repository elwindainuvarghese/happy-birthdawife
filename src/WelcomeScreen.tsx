import { useState, useEffect } from 'react';
import { Sparkles, Gift } from 'lucide-react';

interface WelcomeScreenProps {
  onEnter: () => void;
}

export default function WelcomeScreen({ onEnter }: WelcomeScreenProps) {
  const [isFading, setIsFading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Small delay to trigger initial entry animations
    const timer = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleEnter = () => {
    setIsFading(true);
    // Wait for fade out animation before unmounting
    setTimeout(() => {
      onEnter();
    }, 1200);
  };

  return (
    <div 
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center transition-all duration-[1200ms] ease-in-out ${
        isFading ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Cinematic Image Background */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat transition-transform duration-[10000ms] ease-out scale-105"
        style={{ 
          backgroundImage: 'url("/assets/intro-bg.png")',
          transform: mounted ? 'scale(1)' : 'scale(1.05)'
        }}
      />
      
      {/* Dark Overlay for contrast */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />

      {/* Content */}
      <div className={`relative z-10 flex flex-col items-center justify-center transition-all duration-1000 delay-300 ${
        mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      }`}>
        <h2 className="font-serif text-3xl sm:text-4xl text-white/90 mb-2 tracking-widest uppercase drop-shadow-xl font-light text-center px-4">
          Happy Birthday,<br/>Cianna
        </h2>
        <div className="h-px w-24 bg-white/30 my-4" />
        
        <button
          onClick={handleEnter}
          className="group relative flex items-center gap-3 mt-8 px-8 py-4 bg-white/10 backdrop-blur-md border border-white/30 rounded-full text-white uppercase tracking-widest text-sm hover:bg-white/20 transition-all duration-500 overflow-hidden"
        >
          <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]" />
          <Gift className="w-5 h-5 text-white/80 group-hover:scale-110 transition-transform duration-500" strokeWidth={1.5} />
          <span>Open Present</span>
          <Sparkles className="w-5 h-5 text-white/80 group-hover:scale-110 transition-transform duration-500" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
