import { useEffect, useRef, useState } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../sections/Footer';
import { Calendar, Download, Trophy, Users, PartyPopper } from 'lucide-react';

export default function EventsPage() {
  const contentRef = useRef<HTMLDivElement>(null);
  const [spinnerVisible, setSpinnerVisible] = useState(false);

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
            setTimeout(() => setSpinnerVisible(true), 800);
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
            LYNN'S CALENDAR
          </h1>
          <p className="font-orbitron text-[14px] lg:text-[16px] text-chrome tracking-[0.15em] uppercase mt-2">
            WE HOST A LOT OF EVENTS
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="relative py-16 lg:py-24">
        <div ref={contentRef} className="max-w-[1200px] mx-auto px-6 lg:px-12">
          {/* Description */}
          <div className="animate-in text-center mb-12" style={{ opacity: 0, transform: 'translateY(30px)' }}>
            <p className="font-rajdhani text-[18px] lg:text-[20px] text-electric-white/90 max-w-[700px] mx-auto leading-[1.7]">
              Check our calendar for all upcoming events. Yours could be one of these events!
            </p>
          </div>

          {/* Game count */}
          <div className="animate-in flex justify-center mb-16" style={{ opacity: 0, transform: 'translateY(30px)' }}>
            <div
              className="relative w-[140px] h-[140px] lg:w-[160px] lg:h-[160px] flex items-center justify-center"
              style={{ opacity: spinnerVisible ? 1 : 0, transform: spinnerVisible ? 'scale(1)' : 'scale(0)', transition: 'all 1s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
            >
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-chrome/40 animate-spinner-rotate" />
              <div
                className="w-[120px] h-[120px] lg:w-[140px] lg:h-[140px] rounded-full flex flex-col items-center justify-center"
                style={{
                  background: 'radial-gradient(circle at 30% 30%, rgba(192,192,200,0.2), rgba(45,27,78,0.6), rgba(10,10,15,0.8))',
                  border: '2px solid rgba(192,192,200,0.4)',
                  boxShadow: '0 0 30px rgba(0,212,255,0.2), inset 0 0 20px rgba(0,212,255,0.1)',
                }}
              >
                <span className="font-orbitron text-[48px] lg:text-[64px] font-bold text-electric-white leading-none">
                  38
                </span>
                <span className="font-pixel text-[9px] lg:text-[11px] text-chrome tracking-wider mt-1">
                  PINBALL MACHINES
                </span>
              </div>
            </div>
          </div>

          {/* Event Types */}
          <div className="grid sm:grid-cols-3 gap-6 mb-12">
            {[
              { icon: Trophy, label: 'LEAGUE PLAY', desc: 'Monterey Flipper Pinball', color: '#00D4FF' },
              { icon: Users, label: 'LADIES LEAGUE', desc: 'Monterey Flipper Ladies', color: '#FF0080' },
              { icon: PartyPopper, label: 'PARTIES', desc: 'Birthday & Corporate', color: '#FFB800' },
            ].map((event) => {
              const Icon = event.icon;
              return (
                <div
                  key={event.label}
                  className="animate-in p-6 rounded-xl chrome-border bg-gradient-to-br from-white/[0.03] to-transparent text-center"
                  style={{ opacity: 0, transform: 'translateY(30px)' }}
                >
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3"
                    style={{
                      border: `2px solid ${event.color}`,
                      boxShadow: `0 0 15px ${event.color}40`,
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: event.color }} />
                  </div>
                  <h3 className="font-orbitron text-[14px] lg:text-[16px] font-semibold text-electric-white mb-1">
                    {event.label}
                  </h3>
                  <p className="font-rajdhani text-[14px] text-dim-text">{event.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Calendar Download Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[
              {
                name: 'Monterey Flipper Pinball',
                ics: 'https://calendar.google.com/calendar/ical/petrala.com_pjm91qg6jtu0lpiip8shfm3j6s%40group.calendar.google.com/public/basic.ics',
                color: '#00D4FF',
              },
              {
                name: 'Monterey Flipper Ladies',
                ics: 'https://calendar.google.com/calendar/ical/c_9338c648f502ee601f11555f49e918b9f2327720fd454581d965f27cc22c2c00%40group.calendar.google.com/public/basic.ics',
                color: '#FF0080',
              },
              {
                name: 'Special Events',
                ics: '#',
                color: '#FFB800',
              },
            ].map((event) => (
              <div
                key={event.name}
                className="animate-in p-5 lg:p-6 rounded-xl chrome-border bg-gradient-to-br from-white/[0.03] to-transparent"
                style={{ opacity: 0, transform: 'translateY(30px)' }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <Calendar className="w-5 h-5" style={{ color: event.color }} />
                  <h3 className="font-orbitron text-[14px] lg:text-[16px] font-semibold text-electric-white">
                    {event.name}
                  </h3>
                </div>
                <a
                  href={event.ics}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-[12px] font-orbitron tracking-wider transition-all duration-300 hover:bg-opacity-20"
                  style={{
                    border: `1px solid ${event.color}`,
                    color: event.color,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor = `${event.color}20`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
                  }}
                >
                  <Download className="w-3 h-3" />
                  Download Calendar
                </a>
              </div>
            ))}
          </div>

          {/* Crew Photo */}
          <div className="animate-in rounded-xl overflow-hidden chrome-border relative" style={{ opacity: 0, transform: 'translateY(30px)' }}>
            <img
              src="/crew-photo-real.jpg"
              alt="The Lynn's Arcade family"
              className="w-full h-[250px] lg:h-[350px] object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-playfield/80 to-transparent" />
            <div className="absolute bottom-4 left-4">
              <span className="font-pixel text-[10px] text-neon-magenta tracking-wider">
                JOIN THE LYNN'S FAMILY
              </span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
