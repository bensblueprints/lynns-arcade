import { useEffect, useRef } from 'react';
import { ExternalLink } from 'lucide-react';

export default function StreamMerch() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = section.querySelectorAll('.stream-card');
            cards.forEach((_card, i) => {
              setTimeout(() => {
                (cards[i] as HTMLElement).style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
                (cards[i] as HTMLElement).style.opacity = '1';
                (cards[i] as HTMLElement).style.transform = 'translateX(0)';
              }, i * 200);
            });

            observer.unobserve(section);
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="links"
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0A0A0F 0%, #2D1B4E 50%, #0A0A0F 100%)' }}
    >
      <div className="relative max-w-[1200px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-0">
          {/* Card 1 - Twitch & YouTube */}
          <div
            className="stream-card p-8 lg:p-12"
            style={{ opacity: 0, transform: 'translateX(-60px)' }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="relative">
                <svg className="w-10 h-10 text-neon-magenta" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z"/>
                </svg>
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-bumper-red animate-pulse" />
              </div>
              <svg className="w-10 h-10 text-bumper-red" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              <span className="font-pixel text-[10px] text-bumper-red tracking-wider animate-blink">
                LIVE
              </span>
            </div>

            <h3 className="font-orbitron text-[24px] lg:text-[28px] font-bold text-electric-white mb-4">
              WATCH US LIVE
            </h3>

            <p className="font-rajdhani text-[16px] lg:text-[18px] text-electric-white/90 leading-[1.7] mb-6">
              Watch us live on our Twitch stream! You can also watch all of our videos on YouTube!
            </p>

            <div className="flex flex-col gap-3">
              <a
                href="https://twitch.tv/lynnsarcade"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-neon-magenta text-neon-magenta font-orbitron text-[13px] tracking-wider hover:bg-neon-magenta/15 hover:shadow-neon-magenta transition-all duration-300 group w-fit"
              >
                Twitch Stream
                <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="https://www.youtube.com/@lynnsarcade"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-bumper-red text-bumper-red font-orbitron text-[13px] tracking-wider hover:bg-bumper-red/15 hover:shadow-[0_0_15px_rgba(230,0,57,0.3)] transition-all duration-300 group w-fit"
              >
                YouTube Channel
                <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[2px] h-[60%] bg-chrome/20" />

          {/* Card 2 - Merch */}
          <div
            className="stream-card p-8 lg:p-12"
            style={{ opacity: 0, transform: 'translateX(60px)' }}
          >
            <h3 className="font-orbitron text-[24px] lg:text-[28px] font-bold text-electric-white mb-4">
              GOT MERCH?
            </h3>

            <p className="font-rajdhani text-[16px] lg:text-[18px] text-electric-white/90 leading-[1.7] mb-6">
              Show your love for Lynn's Arcade with our official merchandise. T-shirts, hoodies, and more!
            </p>

            <a
              href="https://www.teepublic.com/t-shirts/dri374"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-amber-gold text-amber-gold font-orbitron text-[13px] tracking-wider hover:bg-amber-gold/15 hover:shadow-[0_0_15px_rgba(255,184,0,0.3)] transition-all duration-300 group w-fit"
            >
              Shop TeePublic
              <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>

            {/* Real merch girl */}
            <div className="mt-6 rounded-xl overflow-hidden chrome-border max-w-[320px]">
              <img
                src="/merch-girl.jpg"
                alt="Lynn's Arcade Merchandise - Got Merch?"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
