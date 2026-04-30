import { useEffect, useRef } from 'react';
import { ExternalLink } from 'lucide-react';

export default function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const panel = panelRef.current;
    if (!section || !panel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Panel slide up
            panel.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
            panel.style.opacity = '1';
            panel.style.transform = 'translateY(0)';

            // Column content stagger
            const leftCol = panel.querySelector('.left-col');
            const rightCol = panel.querySelector('.right-col');

            if (leftCol) {
              const els = leftCol.querySelectorAll('.stagger-in');
              els.forEach((el, i) => {
                setTimeout(() => {
                  (el as HTMLElement).style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
                  (el as HTMLElement).style.opacity = '1';
                  (el as HTMLElement).style.transform = 'translateX(0)';
                }, 300 + i * 100);
              });
            }

            if (rightCol) {
              const els = rightCol.querySelectorAll('.stagger-in');
              els.forEach((el, i) => {
                setTimeout(() => {
                  (el as HTMLElement).style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
                  (el as HTMLElement).style.opacity = '1';
                  (el as HTMLElement).style.transform = 'translateX(0)';
                }, 500 + i * 100);
              });
            }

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
      id="beer"
      className="relative py-24 lg:py-32"
      style={{ background: '#0A0A0F' }}
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <div
          ref={panelRef}
          className="relative rounded-2xl overflow-hidden"
          style={{
            background: 'rgba(15,15,25,0.95)',
            borderTop: '3px solid rgba(192,192,200,0.4)',
            borderBottom: '3px solid rgba(192,192,200,0.4)',
            boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.5), inset 0 -2px 10px rgba(0,0,0,0.5)',
            opacity: 0,
            transform: 'translateY(80px)',
          }}
        >
          <div className="grid lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-chrome/20">
            {/* Left Column - Entry Options */}
            <div className="left-col p-8 lg:p-12">
              <div className="stagger-in flex items-center gap-2 mb-2" style={{ opacity: 0, transform: 'translateX(-30px)' }}>
                <h2 className="font-orbitron text-[20px] lg:text-[24px] font-bold text-electric-white">
                  ENTRY OPTIONS
                </h2>
                <span className="w-[2px] h-[18px] bg-neon-blue animate-blink" />
              </div>

              <p
                className="stagger-in font-pixel text-[10px] lg:text-[12px] text-neon-magenta tracking-wider mb-8"
                style={{ opacity: 0, transform: 'translateX(-30px)' }}
              >
                38 GAMES SET TO FREE PLAY
              </p>

              {/* Price Cards */}
              <div className="flex flex-col gap-4">
                <div
                  className="stagger-in relative p-5 lg:p-6 rounded-xl chrome-border bg-gradient-to-r from-amber-gold/10 to-transparent"
                  style={{ opacity: 0, transform: 'translateX(-30px)' }}
                >
                  <span className="absolute top-3 right-3 font-pixel text-[9px] text-neon-blue">1UP</span>
                  <span className="font-orbitron text-[32px] lg:text-[36px] font-bold text-amber-gold text-glow-amber">
                    $10
                  </span>
                  <span className="font-orbitron text-[16px] text-amber-gold/80 ml-2">/ HOUR</span>
                  <p className="font-rajdhani text-[14px] text-dim-text mt-1">PER PERSON</p>
                </div>

                <div
                  className="stagger-in relative p-5 lg:p-6 rounded-xl chrome-border bg-gradient-to-r from-amber-gold/10 to-transparent"
                  style={{ opacity: 0, transform: 'translateX(-30px)' }}
                >
                  <span className="absolute top-3 right-3 font-pixel text-[9px] text-neon-magenta">MAX</span>
                  <div className="flex flex-col gap-2">
                    <div>
                      <span className="font-orbitron text-[32px] lg:text-[36px] font-bold text-amber-gold text-glow-amber">
                        $20
                      </span>
                      <span className="font-orbitron text-[16px] text-amber-gold/80 ml-2">/ DAY</span>
                      <span className="font-rajdhani text-[14px] text-dim-text ml-2">Adults</span>
                    </div>
                    <div>
                      <span className="font-orbitron text-[28px] lg:text-[32px] font-bold text-amber-gold/80">
                        $15
                      </span>
                      <span className="font-orbitron text-[14px] text-amber-gold/60 ml-2">/ DAY</span>
                      <span className="font-rajdhani text-[14px] text-dim-text ml-2">Youth (17 and under)</span>
                    </div>
                  </div>
                </div>
              </div>

              <p
                className="stagger-in font-rajdhani text-[14px] lg:text-[16px] text-dim-text italic mt-6"
                style={{ opacity: 0, transform: 'translateX(-30px)' }}
              >
                You don't have to pay to play if you just want to have a beverage and hang out.
              </p>
            </div>

            {/* Right Column - Beer */}
            <div className="right-col p-8 lg:p-12">
              <div className="stagger-in flex items-center gap-2 mb-2" style={{ opacity: 0, transform: 'translateX(30px)' }}>
                <h2 className="font-orbitron text-[20px] lg:text-[24px] font-bold text-electric-white">
                  THE BEER @ LYNN'S
                </h2>
                <span className="w-[2px] h-[18px] bg-neon-magenta animate-blink" />
              </div>

              <p
                className="stagger-in font-pixel text-[10px] lg:text-[12px] text-neon-blue tracking-wider mb-6"
                style={{ opacity: 0, transform: 'translateX(30px)' }}
              >
                100+ BEERS AND NOT BEERS
              </p>

              <p
                className="stagger-in font-rajdhani text-[16px] lg:text-[18px] text-electric-white/90 leading-[1.7] mb-6"
                style={{ opacity: 0, transform: 'translateX(30px)' }}
              >
                We have a carefully curated selection of 100+ beers and not beers here at Lynn's! 
                We are a Can Slangery after all! We source from multiple distributors and 
                directly from 20+ breweries. You'd have to drive 100 miles to get maybe 80% of our beer selection.
              </p>

              <div
                className="stagger-in mb-6" style={{ opacity: 0, transform: 'translateX(30px)' }}
              >
                <a
                  href="https://untappd.com/v/lynns-arcade-a-pinball-parlor-and-can-slangery/9316794"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg chrome-border bg-gradient-to-r from-neon-blue/10 to-transparent text-neon-blue font-orbitron text-[13px] lg:text-[14px] tracking-wider hover:bg-neon-blue/20 hover:border-neon-blue/60 transition-all duration-300 group"
                >
                  Check our lineup at Untappd!
                  <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>

              <p
                className="stagger-in font-rajdhani text-[18px] lg:text-[20px] font-semibold text-amber-gold italic"
                style={{ opacity: 0, transform: 'translateX(30px)' }}
              >
                Come crack a can with us!
              </p>

              {/* Beer image */}
              <div
                className="stagger-in mt-6 rounded-xl overflow-hidden chrome-border"
                style={{ opacity: 0, transform: 'translateX(30px)' }}
              >
                <img
                  src="/beer-cans.jpg"
                  alt="Craft Beer Selection"
                  className="w-full h-40 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
