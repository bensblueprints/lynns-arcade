import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import Navigation from '../components/Navigation';
import Footer from '../sections/Footer';

export default function AboutPage() {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const content = contentRef.current;
    if (!content) return;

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
            observer.unobserve(content);
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative bg-playfield min-h-screen">
      <Navigation />

      {/* Page Header */}
      <section
        className="relative min-h-[40vh] flex flex-col items-center justify-center pt-[72px] overflow-hidden"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, #2D1B4E 0%, #0A0A0F 70%)',
        }}
      >
        <div className="relative z-[2] flex flex-col items-center text-center px-6">
          <h1 className="font-pixel text-[32px] sm:text-[40px] lg:text-[48px] text-electric-white text-glow-blue">
            ABOUT US
          </h1>
          <p className="font-orbitron text-[14px] lg:text-[16px] text-chrome tracking-[0.15em] uppercase mt-2">
            WHO ARE WE?
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="relative py-16 lg:py-24">
        <div ref={contentRef} className="max-w-[1200px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-[55%_45%] gap-12 lg:gap-16 items-start">
            {/* Text Content */}
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3 animate-in" style={{ opacity: 0, transform: 'translateX(-30px)' }}>
                <div className="w-2 h-2 rounded-full bg-neon-blue" />
                <span className="font-orbitron text-[14px] tracking-[0.15em] text-neon-blue uppercase">
                  THE LYNN'S FAMILY
                </span>
              </div>

              <h2
                className="font-orbitron text-[24px] sm:text-[28px] lg:text-[32px] font-bold text-electric-white leading-[1.3] animate-in"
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

              <Link
                to="/history"
                className="animate-in inline-flex items-center gap-2 mt-2 font-rajdhani text-[16px] text-neon-blue hover:text-glow-blue transition-all"
                style={{ opacity: 0, transform: 'translateX(-20px)' }}
              >
                Learn about the history of pinball
              </Link>

              {/* Owner Photos */}
              <div className="flex flex-wrap gap-6 mt-4 animate-in" style={{ opacity: 0, transform: 'translateX(-20px)' }}>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full overflow-hidden chrome-border">
                    <img src="/owner-matt.jpg" alt="Matthew Talley" className="w-full h-full object-cover" />
                  </div>
                  <span className="font-orbitron text-[11px] text-chrome tracking-wider">MATT</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full overflow-hidden chrome-border">
                    <img src="/cary-owner.png" alt="Cary Carmichael" className="w-full h-full object-cover" />
                  </div>
                  <span className="font-orbitron text-[11px] text-chrome tracking-wider">CARY</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full overflow-hidden chrome-border">
                    <img src="/nikki-owner.png" alt="Nikki Carmichael" className="w-full h-full object-cover" />
                  </div>
                  <span className="font-orbitron text-[11px] text-neon-magenta tracking-wider">NIKKI</span>
                </div>
              </div>
            </div>

            {/* Crew Photo */}
            <div className="relative flex flex-col items-center gap-6">
              <div className="relative w-full rounded-2xl overflow-hidden chrome-border">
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

              {/* Frankenstein character */}
              <div className="w-full max-w-[250px] animate-in" style={{ opacity: 0, transform: 'translateY(20px)' }}>
                <img src="/frankenstein.png" alt="Frankenstein pinball art" className="w-full h-auto" />
              </div>

              <Link
                to="/events"
                className="animate-in inline-flex items-center gap-2 px-5 py-3 rounded-lg neon-border-blue text-neon-blue font-orbitron text-[13px] tracking-wider hover:bg-neon-blue/20 transition-all"
                style={{ opacity: 0, transform: 'translateY(20px)' }}
              >
                Check out our Events
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
