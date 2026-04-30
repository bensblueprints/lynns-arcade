import { useEffect, useRef, useState } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../sections/Footer';
import { Send, Mail, Phone } from 'lucide-react';

export default function RepairPage() {
  const contentRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && message) {
      setSubmitted(true);
      setTimeout(() => {
        setEmail('');
        setMessage('');
        setSubmitted(false);
      }, 3000);
    }
  };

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
            REPAIRS
          </h1>
          <p className="font-orbitron text-[14px] lg:text-[16px] text-chrome tracking-[0.15em] uppercase mt-2">
            PINBALL MACHINE SERVICE
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="relative py-16 lg:py-24">
        <div ref={contentRef} className="max-w-[1200px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-12 lg:gap-16">
            {/* Left - Content */}
            <div className="flex flex-col gap-6">
              <div className="animate-in" style={{ opacity: 0, transform: 'translateY(30px)' }}>
                <h2 className="font-orbitron text-[20px] lg:text-[24px] font-bold text-electric-white mb-4">
                  WE PUT A LOT OF TIME AND LOVE INTO THE UPKEEP OF OUR GAMES
                </h2>
                <p className="font-rajdhani text-[16px] lg:text-[18px] text-electric-white/90 leading-[1.7]">
                  From the replacement of rubber, components and wiring in machines ranging from 
                  the 1950s to the modern era, to the cleaning and waxing and making them look 
                  mint... pinball involves a lot of upkeep to ensure that these games run smoothly.
                </p>
              </div>

              <div className="animate-in" style={{ opacity: 0, transform: 'translateY(30px)' }}>
                <p className="font-rajdhani text-[16px] lg:text-[18px] text-electric-white/90 leading-[1.7]">
                  If you own a pinball machine, be it at your place of business or your home, 
                  we can fix and maintain it for you. Our professional technician makes house 
                  calls, and will repair your game as well as instruct you on good pinball health. 
                  A healthy machine is a happy machine, and we hate to see unhappy pinball machines!
                </p>
              </div>

              {/* Repair Photo */}
              <div className="animate-in rounded-xl overflow-hidden chrome-border" style={{ opacity: 0, transform: 'translateY(30px)' }}>
                <img src="/pinball-repair.jpg" alt="Pinball machine repair" className="w-full h-auto object-cover" />
              </div>

              {/* Contact Info */}
              <div className="animate-in flex flex-col gap-3 mt-4" style={{ opacity: 0, transform: 'translateY(30px)' }}>
                <a href="tel:831-641-7173" className="flex items-center gap-3 text-electric-white hover:text-neon-blue transition-colors">
                  <Phone className="w-5 h-5 text-neon-blue" />
                  <span className="font-orbitron text-[18px]">831-641-7173</span>
                </a>
                <a href="mailto:playpinball@lynnsarcade.com" className="flex items-center gap-3 text-electric-white hover:text-neon-blue transition-colors">
                  <Mail className="w-5 h-5 text-neon-blue" />
                  <span className="font-rajdhani text-[16px]">playpinball@lynnsarcade.com</span>
                </a>
              </div>
            </div>

            {/* Right - Contact Form */}
            <div className="animate-in p-6 lg:p-8 rounded-2xl chrome-border bg-gradient-to-br from-white/[0.03] to-transparent" style={{ opacity: 0, transform: 'translateY(30px)' }}>
              <h3 className="font-orbitron text-[18px] lg:text-[20px] font-bold text-electric-white mb-4">
                CONTACT FORM
              </h3>
              <p className="font-rajdhani text-[14px] lg:text-[16px] text-dim-text mb-6 leading-[1.6]">
                Please leave us a message regarding your service needs, including the name of the 
                game, the issue, and a phone number if you'd like. We generally respond to emails 
                within one business day.
              </p>

              {submitted ? (
                <div className="flex flex-col items-center gap-4 py-8">
                  <div className="w-16 h-16 rounded-full bg-neon-blue/20 flex items-center justify-center">
                    <Send className="w-8 h-8 text-neon-blue" />
                  </div>
                  <p className="font-orbitron text-[16px] text-neon-blue text-center">
                    MESSAGE SENT!
                  </p>
                  <p className="font-rajdhani text-[14px] text-dim-text text-center">
                    We'll get back to you within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <label className="font-orbitron text-[12px] tracking-wider text-chrome mb-2 block">
                      EMAIL *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-playfield border border-chrome/30 text-electric-white font-rajdhani text-[16px] focus:border-neon-blue focus:outline-none focus:shadow-neon-blue transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="font-orbitron text-[12px] tracking-wider text-chrome mb-2 block">
                      YOUR MESSAGE *
                    </label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg bg-playfield border border-chrome/30 text-electric-white font-rajdhani text-[16px] focus:border-neon-blue focus:outline-none focus:shadow-neon-blue transition-all resize-none"
                      placeholder="Tell us about your pinball machine and the issue..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-neon-blue text-playfield font-orbitron text-[14px] tracking-wider hover:bg-electric-white transition-all duration-300"
                  >
                    <Send className="w-4 h-4" />
                    REQUEST SERVICE
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
