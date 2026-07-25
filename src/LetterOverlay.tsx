import { X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface LetterOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LetterOverlay({ isOpen, onClose }: LetterOverlayProps) {
  const [render, setRender] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setRender(true);
      // Small delay to allow render before transition
      setTimeout(() => setShow(true), 50);
    } else {
      setShow(false);
      // Wait for transition before unmounting
      setTimeout(() => setRender(false), 1000); // matches duration-1000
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
        className={`relative w-full max-w-3xl max-h-[85vh] overflow-y-auto no-scrollbar bg-white/5 border border-white/10 rounded-3xl p-8 sm:p-12 md:p-16 shadow-2xl transition-all duration-1000 ease-out transform ${
          show ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-12 opacity-0 scale-95'
        }`}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors duration-300 z-20"
        >
          <X className="w-6 h-6" strokeWidth={1.5} />
        </button>

        <div className="flex flex-col gap-8 text-white/90 font-serif leading-relaxed text-base sm:text-lg md:text-xl font-light tracking-wide relative z-10">
          
          <div className="flex justify-center mb-2 transition-all duration-1000 ease-out" style={{ opacity: show ? 1 : 0, transform: show ? 'scale(1) rotate(5deg)' : 'scale(0.8) rotate(-5deg)', transitionDelay: '200ms' }}>
             <img 
              src="/assets/envelope-cutout.png" 
              alt="Envelope doodle cutout"
              className="w-24 sm:w-32 lg:w-40 opacity-90 drop-shadow-xl mix-blend-screen pointer-events-none"
            />
          </div>

          <p className="transition-all duration-1000 ease-out" style={{ opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(10px)', transitionDelay: '300ms' }}>
            Cianna,
          </p>
          
          <p className="transition-all duration-1000 ease-out" style={{ opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(10px)', transitionDelay: '500ms' }}>
            There's something I've never actually said out loud, not because I forgot, but because some things feel too big for spoken words, so I'm trusting a screen to hold what my voice usually loses halfway through.
          </p>

          <p className="transition-all duration-1000 ease-out" style={{ opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(10px)', transitionDelay: '700ms' }}>
            There's a version of you that I don't think anyone else gets to see. Not the strong one the world keeps asking you to be. Not the one who says "I'm fine" a little too fast so no one has to worry. I mean the quiet one — the one who goes silent right before she says something true, whose eyes give away the answer before her mouth decides whether to. I've spent so long paying attention to that version of you that I sometimes forget the rest of the world doesn't know she exists.
          </p>

          <p className="transition-all duration-1000 ease-out" style={{ opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(10px)', transitionDelay: '900ms' }}>
            I remember exactly how it feels when you text "what 🤣" like it's nothing, when really it's you deflecting, softening something, making room for me instead of yourself — you do that constantly, give people room before you give it to yourself, and I notice every time, even when I don't say so. I notice the version of you that apologizes for things that were never your fault. I notice how hard you try to be okay for other people before you've asked whether you actually are. And I want you to know — clearly, plainly, so there's no mistaking it — that you don't have to do that with me. Not today. Not ever. You are allowed to be tired here. You are allowed to be difficult here. You are allowed to just exist here, without performing okay-ness for my sake.
          </p>

          <p className="transition-all duration-1000 ease-out" style={{ opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(10px)', transitionDelay: '1100ms' }}>
            I think about the weight you've been carrying this year and I don't have a clever line for it, I just have this: I see it. I see how much it costs you to get through an ordinary day sometimes, and I am in awe — not in the soft, throwaway way people use that word, but actually in awe — of the fact that you keep choosing to stay in the fight anyway. That you keep choosing softness in a year that gave you every excuse not to.
          </p>

          <p className="transition-all duration-1000 ease-out italic text-white" style={{ opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(10px)', transitionDelay: '1300ms' }}>
            So here it is, the thing I've been circling this whole time —<br/><br/>
            Happy birthday.
          </p>

          <p className="transition-all duration-1000 ease-out" style={{ opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(10px)', transitionDelay: '1500ms' }}>
            Not because it's a date on a calendar, but because it's the day the world got you in it, and I need you to understand what that actually means to me: it means every ordinary Tuesday since has had the chance to become extraordinary, purely because you were somewhere in it, breathing, existing, being exactly, complicatedly, imperfectly you. I don't wish you ease this year — I wish you evidence. Proof, slowly gathered, day by day, that you are worth staying for. That your presence is not a burden anyone is tolerating. That the people who love you — and I am one of them, always — are not here out of duty. We're here because you're the kind of person worth being here for.
          </p>

          <p className="transition-all duration-1000 ease-out" style={{ opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(10px)', transitionDelay: '1700ms' }}>
            I love you. Not the easy parts only. All of it. The overthinking, the silences, the 2am doubts, the version of you that's still learning to believe what I already know to be true.
          </p>

          <p className="transition-all duration-1000 ease-out" style={{ opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(10px)', transitionDelay: '1900ms' }}>
            Happy birthday, Cianna. I'm so glad you're here.
          </p>

          <div className="flex justify-between items-end mt-8 transition-all duration-1000 ease-out" style={{ opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(10px)', transitionDelay: '2100ms' }}>
            <img 
              src="/assets/sunflower-cutout.png" 
              alt="Sunflower doodle cutout"
              className="w-28 sm:w-40 lg:w-56 opacity-90 drop-shadow-2xl -rotate-[10deg] mix-blend-screen pointer-events-none"
            />
            <p className="text-white/70 italic text-sm sm:text-base">— Gwan Sik</p>
          </div>
        </div>
      </div>
    </div>
  );
}
