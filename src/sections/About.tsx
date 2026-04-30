import { useEffect, useRef } from 'react';

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const els = content.querySelectorAll('.animate-in');
            els.forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateX(0)';
              }, i * 150);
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
      id="about"
      className="relative min-h-screen flex items-center py-24 lg:py-32 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0A0A0F 0%, #2D1B4E 30%, #0A0A0F 100%)',
      }}
    >
      <div ref={contentRef} className="max-w-[1200px] mx-auto px-6 lg:px-12 w-full">
        <div className="grid lg:grid-cols-[55%_45%] gap-12 lg:gap-16 items-center">
          {/* Text content */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3 animate-in" style={{ opacity: 0, transform: 'translateX(-30px)' }}>
              <div className="w-2 h-2 rounded-full bg-neon-blue" />
              <span className="font-orbitron text-[14px] tracking-[0.15em] text-neon-blue uppercase">
                WHO ARE WE?
              </span>
            </div>

            <h2
              className="font-orbitron text-[28px] sm:text-[32px] lg:text-[36px] font-bold text-electric-white leading-[1.3] animate-in"
              style={{ opacity: 0, transform: 'translateX(-40px)' }}
            >
              OUR PASSION IS PINBALL
            </h2>

            <p
              className="font-rajdhani text-[16px] lg:text-[18px] text-electric-white/90 leading-[1.7] animate-in"
              style={{ opacity: 0, transform: 'translateX(-30px)' }}
            >
              Put simply, we are a family of pinball enthusiasts. We are inclusive, welcoming, 
              and always ready to coach new players into becoming future champions.
            </p>

            <p
              className="font-rajdhani text-[16px] lg:text-[18px] text-electric-white/90 leading-[1.7] animate-in"
              style={{ opacity: 0, transform: 'translateX(-30px)' }}
            >
              Owners <span className="text-neon-blue font-semibold">Matthew Talley</span>,{' '}
              <span className="text-neon-magenta font-semibold">Cary</span> and{' '}
              <span className="text-neon-magenta font-semibold">Nikki Carmichael</span> opened 
              Lynn's Arcade in 2019, and miraculously survived Covid-19 lockdown with the help 
              of league members.
            </p>

            <p
              className="font-rajdhani text-[16px] lg:text-[18px] text-electric-white/90 leading-[1.7] animate-in"
              style={{ opacity: 0, transform: 'translateX(-30px)' }}
            >
              Since then, the Lynn's family has grown and continues to flourish. Whether you 
              simply want to improve your skills on your own or play in our league, Monterey 
              Flipper Pinball, we can accommodate your needs. We can also accommodate both 
              corporate and birthday parties.
            </p>

            <div className="flex flex-wrap gap-6 mt-4 animate-in" style={{ opacity: 0, transform: 'translateX(-20px)' }}>
              {/* Owner photos */}
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full overflow-hidden chrome-border">
                  <img src="/owner-matt.jpg" alt="Matthew Talley" className="w-full h-full object-cover" />
                </div>
                <span className="font-orbitron text-[10px] text-chrome tracking-wider">MATT</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full overflow-hidden chrome-border">
                  <img src="/cary-owner.png" alt="Cary Carmichael" className="w-full h-full object-cover" />
                </div>
                <span className="font-orbitron text-[10px] text-chrome tracking-wider">CARY</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full overflow-hidden chrome-border">
                  <img src="/nikki-owner.png" alt="Nikki Carmichael" className="w-full h-full object-cover" />
                </div>
                <span className="font-orbitron text-[10px] text-neon-magenta tracking-wider">NIKKI</span>
              </div>
            </div>

            <a
              href="http://mfpinball.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="animate-in inline-flex items-center gap-2 mt-2 font-rajdhani text-[16px] text-neon-blue hover:text-glow-blue transition-all"
              style={{ opacity: 0, transform: 'translateX(-20px)' }}
            >
              Learn more about Monterey Flipper Pinball and our Ladies League
            </a>
          </div>

          {/* Crew photo - REAL */}
          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-[500px] rounded-2xl overflow-hidden chrome-border">
              <img
                src="/crew-photo-real.jpg"
                alt="The Lynn's Arcade crew"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-playfield/60 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="font-pixel text-[10px] text-neon-blue tracking-wider">
                  THE LYNN'S FAMILY
                </span>
              </div>
            </div>
            {/* Decorative ball */}
            <div
              className="absolute -top-4 -right-4 w-10 h-10 rounded-full hidden lg:block"
              style={{
                background: 'radial-gradient(circle at 30% 30%, #F0F0F5, #C0C0C8, #606068, #1A1A20)',
                boxShadow: '0 0 20px rgba(0,212,255,0.4)',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
