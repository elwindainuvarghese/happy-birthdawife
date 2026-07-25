import React, { useEffect, useState, useRef } from 'react';
import { Sparkles, Heart, Music, Mail } from 'lucide-react';
import BoomerangVideoBg from './BoomerangVideoBg';
import LetterOverlay from './LetterOverlay';
import MemoriesOverlay from './MemoriesOverlay';
const BG_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260511_131941_d136af49-e243-493a-be14-6ff3f24e09e6.mp4';

export default function App() {
  const [mounted, setMounted] = useState(false);
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [isMemoriesOpen, setIsMemoriesOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const hasInteracted = useRef(false);

  useEffect(() => {
    // Trigger animations after mount to kick off CSS transitions
    const timer = setTimeout(() => setMounted(true), 100);
    
    const handleFirstInteraction = () => {
      if (!hasInteracted.current && audioRef.current) {
        hasInteracted.current = true;
        audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    };
    
    document.addEventListener('click', handleFirstInteraction, { once: true });
    
    return () => {
      clearTimeout(timer);
      document.removeEventListener('click', handleFirstInteraction);
    };
  }, []);

  const toggleAudio = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering the document interaction if it hasn't fired yet
    hasInteracted.current = true; // Mark as interacted
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }
  };

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">
      {/* 1. The Video Layer (z-0) */}
      <BoomerangVideoBg src={BG_VIDEO} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 z-0 bg-black/10 pointer-events-none" />

      {/* 
        4. Invisible Micro-Navigation (z-30) 
        Fade this nav in with a 2-second delay.
      */}
      <nav 
        className={`absolute top-8 left-0 right-0 z-30 px-6 sm:px-12 flex justify-between items-start w-full pointer-events-auto transition-all duration-1000 delay-[2000ms] ${
          mounted ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="flex gap-4 sm:gap-10">
          <a href="#worlds" className="text-[10px] uppercase tracking-[0.3em] text-white/70 hover:text-white transition-colors">Worlds</a>
          <a href="#atelier" className="hidden sm:block text-[10px] uppercase tracking-[0.3em] text-white/70 hover:text-white transition-colors">Atelier</a>
          <a href="#immersions" className="hidden sm:block text-[10px] uppercase tracking-[0.3em] text-white/70 hover:text-white transition-colors">Immersions</a>
        </div>
        
        <div className="absolute left-1/2 -translate-x-1/2">
          <Sparkles className="w-5 h-5 text-white/90 drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]" strokeWidth={1} />
        </div>

        <div className="flex gap-4 sm:gap-10">
          <a href="#craft" className="hidden sm:block text-[10px] uppercase tracking-[0.3em] text-white/70 hover:text-white transition-colors">Craft</a>
          <a href="#codex" className="hidden sm:block text-[10px] uppercase tracking-[0.3em] text-white/70 hover:text-white transition-colors">Codex</a>
          <a href="#connect" className="text-[10px] uppercase tracking-[0.3em] text-white/70 hover:text-white transition-colors">Connect</a>
        </div>
      </nav>

      {/* 
        2 & 3. Content Wrapper (z-10 & z-20) 
      */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center pt-10">
        
        {/* 2. Ethereal Typography (z-10) 
            3-second delay so it appears once the cave is open. 
        */}
        <div 
          className={`flex flex-col items-center text-center transition-all duration-1000 delay-[500ms] ease-out ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white font-light leading-none tracking-tighter drop-shadow-2xl">
            Happy Birthday,
            <br />
            <span className="italic font-thin text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.8)]">
              Cianna
            </span>
          </h1>
        </div>

        {/* 3. The Glassmorphism Cards (z-20) 
            4-second delay so they appear after the Birthday text. 
        */}
        <div 
          className={`flex flex-wrap justify-center gap-6 sm:gap-12 mt-12 sm:mt-16 transition-all duration-1000 delay-[1000ms] ease-out pointer-events-auto ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div onClick={() => setIsMemoriesOpen(true)} className="flex flex-col items-center justify-center w-40 h-48 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 text-white hover:bg-white/20 transition-all duration-500 cursor-pointer group shadow-2xl hover:shadow-[0_15px_30px_rgba(255,255,255,0.1)] hover:-translate-y-1">
            <Heart className="w-6 h-6 text-white/70 group-hover:text-white transition-colors mb-4" strokeWidth={1} />
            <span className="text-[10px] uppercase tracking-[0.2em] font-medium group-hover:drop-shadow-md">Memories</span>
          </div>

          <div onClick={() => setIsLetterOpen(true)} className="flex flex-col items-center justify-center w-40 h-48 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 text-white hover:bg-white/20 transition-all duration-500 cursor-pointer group shadow-2xl hover:shadow-[0_15px_30px_rgba(255,255,255,0.1)] hover:-translate-y-1">
            <Mail className="w-6 h-6 text-white/70 group-hover:text-white transition-colors mb-4" strokeWidth={1} />
            <span className="text-[10px] uppercase tracking-[0.2em] font-medium group-hover:drop-shadow-md">A Letter</span>
          </div>

          <div onClick={toggleAudio} className="flex flex-col items-center justify-center w-40 h-48 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 text-white hover:bg-white/20 transition-all duration-500 cursor-pointer group shadow-2xl hover:shadow-[0_15px_30px_rgba(255,255,255,0.1)] hover:-translate-y-1">
            <Music className={`w-6 h-6 text-white/70 group-hover:text-white transition-colors mb-4 ${isPlaying ? 'animate-pulse text-white' : ''}`} strokeWidth={1} />
            <span className="text-[10px] uppercase tracking-[0.2em] font-medium group-hover:drop-shadow-md">
              {isPlaying ? 'Playing...' : 'Our Song'}
            </span>
          </div>
        </div>
      </div>
      
      {/* Background Audio */}
      <audio ref={audioRef} src="/audio/perfect.mp3" loop />
      
      <MemoriesOverlay isOpen={isMemoriesOpen} onClose={() => setIsMemoriesOpen(false)} />
      <LetterOverlay isOpen={isLetterOpen} onClose={() => setIsLetterOpen(false)} />
    </section>
  );
}
