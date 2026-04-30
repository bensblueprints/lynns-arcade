import { useEffect, useRef } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../sections/Footer';
import { ExternalLink } from 'lucide-react';

const communityLinks = [
  {
    label: 'MONTEREY FLIPPER PINBALL',
    url: 'http://mfpinball.org/',
    desc: 'Our local pinball league',
    color: '#00D4FF',
  },
  {
    label: 'MONTEREY FLIPPER LADIES',
    url: 'http://mfpinball.org/',
    desc: 'Ladies pinball league',
    color: '#FF0080',
  },
  {
    label: 'PINBALLMAP.COM',
    url: 'https://pinballmap.com/map/?by_location_id=12883',
    desc: 'Find our current game lineup',
    color: '#FFB800',
  },
  {
    label: 'UNTAPPD',
    url: 'https://untappd.com/v/lynns-arcade-a-pinball-parlor-and-can-slangery/9316794',
    desc: 'Check our beer selection',
    color: '#00D4FF',
  },
  {
    label: 'TWITCH',
    url: 'https://twitch.tv/lynnsarcade',
    desc: 'Watch us live',
    color: '#FF0080',
  },
  {
    label: 'YOUTUBE',
    url: 'https://www.youtube.com/@lynnsarcade',
    desc: 'All our videos',
    color: '#E60039',
  },
  {
    label: 'TEEPUBLIC',
    url: 'https://www.teepublic.com/t-shirts/dri374',
    desc: 'Official merchandise',
    color: '#FFB800',
  },
  {
    label: 'INSTAGRAM',
    url: 'https://www.instagram.com/lynnsarcade/',
    desc: 'Follow us on Instagram',
    color: '#FF0080',
  },
  {
    label: 'FACEBOOK',
    url: 'https://www.facebook.com/lynnsarcade/',
    desc: 'Follow us on Facebook',
    color: '#00D4FF',
  },
];

export default function LinksPage() {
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
                (el as HTMLElement).style.transform = 'translateY(0)';
              }, i * 100);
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
            LINKS
          </h1>
          <p className="font-orbitron text-[14px] lg:text-[16px] text-chrome tracking-[0.15em] uppercase mt-2">
            OUR COMMUNITY
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="relative py-16 lg:py-24">
        <div ref={contentRef} className="max-w-[900px] mx-auto px-6 lg:px-12">
          {/* Backglass Banner */}
          <div className="animate-in mb-12 rounded-2xl overflow-hidden chrome-border" style={{ opacity: 0, transform: 'translateY(30px)' }}>
            <img src="/backglass-banner.png" alt="Lynn's Arcade backglass art" className="w-full h-auto object-cover" />
          </div>

          {/* Links Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {communityLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="animate-in group p-5 lg:p-6 rounded-xl chrome-border bg-gradient-to-br from-white/[0.03] to-transparent hover:-translate-y-1 transition-all duration-300"
                style={{ opacity: 0, transform: 'translateY(20px)' }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <ExternalLink className="w-4 h-4 flex-shrink-0" style={{ color: link.color }} />
                  <h3
                    className="font-orbitron text-[12px] lg:text-[13px] font-semibold leading-tight"
                    style={{ color: link.color }}
                  >
                    {link.label}
                  </h3>
                </div>
                <p className="font-rajdhani text-[14px] text-dim-text group-hover:text-electric-white/80 transition-colors">
                  {link.desc}
                </p>

                <div
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    boxShadow: `inset 0 0 30px ${link.color}10, 0 0 20px ${link.color}10`,
                  }}
                />
              </a>
            ))}
          </div>

          {/* Merch Girl */}
          <div className="animate-in mt-12 flex justify-center" style={{ opacity: 0, transform: 'translateY(30px)' }}>
            <div className="max-w-[400px] rounded-2xl overflow-hidden chrome-border">
              <img src="/merch-girl.jpg" alt="Got Merch? Lynn's Arcade" className="w-full h-auto object-cover" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
