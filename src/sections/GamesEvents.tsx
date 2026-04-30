import { useEffect, useRef, useState } from 'react';
import { MapPin, Calendar, Download } from 'lucide-react';

export default function GamesEvents() {
  const sectionRef = useRef<HTMLElement>(null);
  const [spinnerVisible, setSpinnerVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const subsections = section.querySelectorAll('.subsection');
            subsections.forEach((sub) => {
              const els = sub.querySelectorAll('.animate-in');
              els.forEach((el, i) => {
                setTimeout(() => {
                  (el as HTMLElement).style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
                  (el as HTMLElement).style.opacity = '1';
                  (el as HTMLElement).style.transform = 'translateY(0)';
                }, i * 150);
              });
            });

            setTimeout(() => setSpinnerVisible(true), 800);
            observer.unobserve(section);
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="games"
      className="relative py-24 lg:py-32"
      style={{ background: '#0A0A0F' }}
    >
      <div className="relative max-w-[1200px] mx-auto px-6 lg:px-12">
        {/* Subsection 5a - Games */}
        <div className="subsection mb-24 lg:mb-32">
          <div className="text-center mb-12">
            <span
              className="animate-in font-orbitron text-[14px] tracking-[0.15em] text-neon-blue uppercase block mb-4"
              style={{ opacity: 0, transform: 'translateY(20px)' }}
            >
              EVER REVOLVING GAMES
            </span>
            <h2
              className="animate-in font-orbitron text-[28px] sm:text-[32px] lg:text-[36px] font-bold text-electric-white"
              style={{ opacity: 0, transform: 'translateY(20px)' }}
            >
              THE GAMES @ LYNN'S
            </h2>
          </div>

          <div className="grid lg:grid-cols-[1fr_1.5fr] gap-8 lg:gap-12 items-center">
            {/* Game count spinner */}
            <div className="flex flex-col items-center">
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

            <div>
              <p
                className="animate-in font-rajdhani text-[16px] lg:text-[18px] text-electric-white/90 leading-[1.7] mb-8"
                style={{ opacity: 0, transform: 'translateY(20px)' }}
              >
                Lynn's has a collection of games that move in and out of the arcade. We have a warehouse 
                filled with games of all eras and we are constantly purchasing new games as they are released. 
                Games rotate through the arcade to freshen our lineup and to move games for location play 
                and home/party rentals.
              </p>

              <div className="flex flex-wrap gap-4 items-center">
                <a
                  href="https://pinballmap.com/map/?by_location_id=12883"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="animate-in group relative w-20 h-20 lg:w-24 lg:h-24 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-125"
                  style={{
                    opacity: 0,
                    transform: 'translateY(20px)',
                    background: 'radial-gradient(circle at 30% 30%, rgba(0,212,255,0.4), rgba(0,212,255,0.15))',
                    border: '2px solid #00D4FF',
                    boxShadow: '0 0 20px rgba(0,212,255,0.4)',
                  }}
                >
                  <MapPin className="w-6 h-6 lg:w-8 lg:h-8 text-neon-blue" />
                </a>
                <div className="flex flex-col justify-center">
                  <span className="font-orbitron text-[14px] text-chrome">Check</span>
                  <a
                    href="https://pinballmap.com/map/?by_location_id=12883"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-orbitron text-[16px] text-neon-blue hover:text-glow-blue transition-all"
                  >
                    PinballMap.com
                  </a>
                  <span className="font-rajdhani text-[14px] text-dim-text">for our current lineup!</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Subsection 5b - Events */}
        <div id="events" className="subsection">
          <div className="text-center mb-12">
            <span
              className="animate-in font-orbitron text-[14px] tracking-[0.15em] text-neon-magenta uppercase block mb-4"
              style={{ opacity: 0, transform: 'translateY(20px)' }}
            >
              WE HOST A LOT OF EVENTS
            </span>
            <h2
              className="animate-in font-orbitron text-[28px] sm:text-[32px] lg:text-[36px] font-bold text-electric-white"
              style={{ opacity: 0, transform: 'translateY(20px)' }}
            >
              LYNN'S CALENDAR
            </h2>
            <p
              className="animate-in font-rajdhani text-[16px] lg:text-[18px] text-electric-white/90 max-w-[600px] mx-auto mt-4"
              style={{ opacity: 0, transform: 'translateY(20px)' }}
            >
              Check our calendar for all upcoming events. Yours could be one of these events!
            </p>
          </div>

          {/* Event Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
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
                style={{ opacity: 0, transform: 'translateY(40px)' }}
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

          {/* Real crew photo */}
          <div
            className="animate-in rounded-xl overflow-hidden chrome-border relative"
            style={{ opacity: 0, transform: 'translateY(20px)' }}
          >
            <img
              src="/crew-photo-real.jpg"
              alt="The Lynn's Arcade family"
              className="w-full h-[200px] lg:h-[300px] object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-playfield/80 to-transparent" />
            <div className="absolute bottom-4 left-4">
              <span className="font-pixel text-[10px] text-neon-magenta tracking-wider">
                BIRTHDAY PARTIES • CORPORATE EVENTS • TOURNAMENTS
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
