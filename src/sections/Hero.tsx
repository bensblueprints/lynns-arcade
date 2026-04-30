import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const bumpersRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const bumpers = bumpersRef.current;
    const scrollInd = scrollRef.current;

    if (title) {
      const chars = title.querySelectorAll('.char');
      chars.forEach((char, i) => {
        (char as HTMLElement).style.opacity = '0';
        (char as HTMLElement).style.transform = 'translateY(40px)';
        setTimeout(() => {
          (char as HTMLElement).style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
          (char as HTMLElement).style.opacity = '1';
          (char as HTMLElement).style.transform = 'translateY(0)';
        }, 800 + i * 50);
      });
    }

    if (subtitle) {
      subtitle.style.opacity = '0';
      subtitle.style.transform = 'translateY(20px)';
      setTimeout(() => {
        subtitle.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        subtitle.style.opacity = '1';
        subtitle.style.transform = 'translateY(0)';
      }, 1400);
    }

    if (bumpers) {
      const bumperEls = bumpers.querySelectorAll('.bumper-item');
      bumperEls.forEach((b, i) => {
        (b as HTMLElement).style.opacity = '0';
        (b as HTMLElement).style.transform = 'scale(0)';
        setTimeout(() => {
          (b as HTMLElement).style.transition = 'opacity 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
          (b as HTMLElement).style.opacity = '1';
          (b as HTMLElement).style.transform = 'scale(1)';
        }, 1600 + i * 100);
      });
    }

    if (scrollInd) {
      scrollInd.style.opacity = '0';
      setTimeout(() => {
        scrollInd.style.transition = 'opacity 0.5s ease-out';
        scrollInd.style.opacity = '1';
      }, 2100);
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      id="play"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Real pinball machines background */}
      <div className="absolute inset-0">
        <img
          src="/hero-pinball-machines.jpg"
          alt="Pinball machines at Lynn's Arcade"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-playfield/70 via-playfield/40 to-playfield" />
      </div>

      {/* Light streaks */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] left-0 w-full h-[1px] bg-neon-blue/10 animate-light-streak" style={{ animationDuration: '18s' }} />
        <div className="absolute top-[40%] left-0 w-full h-[1px] bg-neon-magenta/10 animate-light-streak" style={{ animationDuration: '25s', animationDelay: '-5s' }} />
        <div className="absolute top-[60%] left-0 w-full h-[1px] bg-amber-gold/10 animate-light-streak" style={{ animationDuration: '22s', animationDelay: '-10s' }} />
      </div>

      {/* Main content */}
      <div className="relative z-[2] flex flex-col items-center text-center px-6 max-w-[900px]">
        <div ref={titleRef} className="char flex justify-center">
          <img
            src="/logo.jpg"
            alt="Lynn's Arcade"
            className="w-[280px] sm:w-[380px] lg:w-[480px] h-auto drop-shadow-[0_0_20px_rgba(0,212,255,0.5)]"
          />
        </div>

        <p
          ref={subtitleRef}
          className="font-orbitron text-[14px] sm:text-[18px] lg:text-[22px] font-bold text-chrome tracking-[0.15em] uppercase mt-4"
        >
          A PINBALL PARLOR AND CAN SLangery
        </p>

        {/* Bumper ring */}
        <div ref={bumpersRef} className="flex flex-wrap justify-center items-end gap-3 sm:gap-4 lg:gap-6 mt-12 lg:mt-16">
          {[
            { label: '38 GAMES', color: '#00D4FF', size: 80 },
            { label: '100+ BEERS', color: '#FF0080', size: 80 },
            { label: 'PLAY', color: '#00D4FF', size: 100 },
            { label: 'FREE PLAY', color: '#FFB800', size: 80 },
            { label: 'EVENTS', color: '#FF0080', size: 80 },
          ].map((bumper, i) => (
            <div
              key={bumper.label}
              className="bumper-item flex flex-col items-center gap-2 group cursor-default"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div
                className="rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{
                  width: `${bumper.size * 0.8}px`,
                  height: `${bumper.size * 0.8}px`,
                  background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.3), ${bumper.color}40, ${bumper.color}20, rgba(10,10,15,0.8))`,
                  border: `2px solid ${bumper.color}`,
                  boxShadow: `0 0 20px ${bumper.color}60, inset 0 0 15px ${bumper.color}30`,
                }}
              >
                <span
                  className="font-orbitron text-[10px] sm:text-[12px] font-semibold text-electric-white text-center leading-tight px-1"
                  style={{ textShadow: `0 0 8px ${bumper.color}` }}
                >
                  {bumper.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div ref={scrollRef} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-[2]">
        <ChevronDown className="w-6 h-6 text-chrome animate-bounce-arrow" />
        <span className="font-pixel text-[10px] text-dim-text animate-blink tracking-wider">
          INSERT COIN
        </span>
      </div>
    </section>
  );
}
