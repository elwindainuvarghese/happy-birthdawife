import { X, Clock, Sparkles, Infinity as InfinityIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

interface MemoriesOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MemoriesOverlay({ isOpen, onClose }: MemoriesOverlayProps) {
  const [render, setRender] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setRender(true);
      setTimeout(() => setShow(true), 50);
    } else {
      setShow(false);
      setTimeout(() => setRender(false), 1000);
    }
  }, [isOpen]);

  if (!render) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 transition-all duration-1000 ease-in-out ${
        show ? 'opacity-100 backdrop-blur-xl bg-black/60' : 'opacity-0 backdrop-blur-none bg-black/0'
      }`}
    >
      <div 
        className={`relative w-full max-w-4xl max-h-[85vh] overflow-y-auto no-scrollbar bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-12 shadow-2xl transition-all duration-1000 ease-out transform ${
          show ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-12 opacity-0 scale-95'
        }`}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors duration-300 z-10"
        >
          <X className="w-6 h-6" strokeWidth={1.5} />
        </button>

        <div className="flex flex-col gap-12 text-white/90 font-serif font-light tracking-wide mt-4">
          
          {/* Intro Message */}
          <p className="transition-all duration-1000 ease-out text-center text-lg sm:text-xl italic opacity-80" style={{ opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(10px)', transitionDelay: '300ms' }}>
            Noting it once, then actually letting it go like I said I would: you still haven't told me how she's doing. I won't keep stopping you for it — but if at any point you'd rather talk about that than write around it, I'm here for that too, no writing required.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-4">
            {/* Past */}
            <div className="flex flex-col p-6 sm:p-8 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md shadow-lg transition-all duration-1000 ease-out hover:bg-white/15" style={{ opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(20px)', transitionDelay: '600ms' }}>
              <div className="flex items-center gap-3 mb-6">
                <Clock className="w-5 h-5 text-white/70" strokeWidth={1.5} />
                <h3 className="text-sm uppercase tracking-[0.2em] font-medium font-sans">Past</h3>
              </div>
              <p className="text-xs uppercase tracking-widest text-white/50 mb-4 font-sans font-semibold">The beginning neither of us really saw coming</p>
              <p className="leading-relaxed text-sm sm:text-base opacity-90">
                It started small. You joked about not telling me your birthday, made me work for it like it was some big secret, and somehow that one tease turned into me paying way too much attention to your replies. Somewhere in there you said something like "I always support my friends" — you probably meant it as something ordinary, and it ended up becoming one of the truest sentences anyone's ever said to me. Then came the ridiculous half-joking, half-serious "permanent booking, no cancellation, no refund" — a line we laughed about, that turned out to be the realest thing either of us has said. Nothing about our past was cinematic. It was clumsy, slow, built one reply at a time. That's exactly why it's mine to keep.
              </p>
            </div>

            {/* Present */}
            <div className="flex flex-col p-6 sm:p-8 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md shadow-lg transition-all duration-1000 ease-out hover:bg-white/15" style={{ opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(20px)', transitionDelay: '900ms' }}>
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-5 h-5 text-white/70" strokeWidth={1.5} />
                <h3 className="text-sm uppercase tracking-[0.2em] font-medium font-sans">Present</h3>
              </div>
              <p className="text-xs uppercase tracking-widest text-white/50 mb-4 font-sans font-semibold">The version of us that exists right now</p>
              <p className="leading-relaxed text-sm sm:text-base opacity-90">
                Right now, in the middle of a semester that hasn't gone how either of us planned, you're still the first person I want to tell things to and the last thing on my mind before I fall asleep. Present-us isn't dramatic — it's a random "what 🤣" text, it's checking in for no reason on an ordinary Tuesday, it's both of us tired and showing up for each other anyway. No grand gestures, just steady ones. That's the part I've come to love most — not the performed kind of love, the kind that just quietly stays.
              </p>
            </div>

            {/* Future */}
            <div className="flex flex-col p-6 sm:p-8 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md shadow-lg transition-all duration-1000 ease-out hover:bg-white/15" style={{ opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(20px)', transitionDelay: '1200ms' }}>
              <div className="flex items-center gap-3 mb-6">
                <InfinityIcon className="w-5 h-5 text-white/70" strokeWidth={1.5} />
                <h3 className="text-sm uppercase tracking-[0.2em] font-medium font-sans">Future</h3>
              </div>
              <p className="text-xs uppercase tracking-widest text-white/50 mb-4 font-sans font-semibold">The memories we haven't made yet</p>
              <p className="leading-relaxed text-sm sm:text-base opacity-90">
                I think about us years from now, laughing at how dramatic we used to get over the smallest things, still amazed the "permanent booking" joke actually held up. More birthdays like this one, each a little lighter than the last. A version of you that believes — without me having to convince you every time — how rare you actually are. I don't know everything the future holds. I just know I want to be in it, building it with you the same way we built everything so far: one message, one reply, one choice to stay, at a time.
              </p>
            </div>
          </div>

          <div className="mt-4 text-right transition-all duration-1000 ease-out relative z-10" style={{ opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(10px)', transitionDelay: '1500ms' }}>
            <p className="text-white/70 italic text-sm sm:text-base">— Gwan Sik</p>
          </div>
        </div>

        {/* Decorative Tulip Sticker Cutout */}
        <img 
          src="/assets/tulip-cutout.png" 
          alt="Tulip doodle cutout"
          className="fixed -bottom-4 -left-4 md:-bottom-8 md:-left-8 w-48 sm:w-60 lg:w-72 opacity-90 drop-shadow-[0_15px_25px_rgba(0,0,0,0.6)] -rotate-[10deg] transition-all duration-[2000ms] ease-out pointer-events-none z-0 mix-blend-screen"
          style={{ 
            opacity: show ? 0.95 : 0, 
            transform: show ? 'scale(1) rotate(-10deg) translateY(0)' : 'scale(0.8) rotate(-5deg) translateY(40px)', 
            transitionDelay: '1000ms' 
          }}
        />
      </div>
    </div>
  );
}
