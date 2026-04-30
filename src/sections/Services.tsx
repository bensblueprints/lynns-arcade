import { useEffect, useRef } from 'react';
import { Gamepad2, Wrench, CalendarDays, Users } from 'lucide-react';

const services = [
  {
    icon: Gamepad2,
    label: 'SELL MACHINES',
    description: 'We sell pinball machines for your home or business.',
    color: '#00D4FF',
  },
  {
    icon: Wrench,
    label: 'SERVICE & REPAIR',
    description: 'Professional repairs and maintenance for all eras of pinball.',
    color: '#FF0080',
  },
  {
    icon: CalendarDays,
    label: 'RENT FOR EVENTS',
    description: 'Rent pinball machines for your party or corporate event.',
    color: '#FFB800',
  },
  {
    icon: Users,
    label: 'HOST EVENTS',
    description: 'Host your birthday party or corporate event at our facility.',
    color: '#E60039',
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (headerRef.current) {
              headerRef.current.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
              headerRef.current.style.opacity = '1';
              headerRef.current.style.transform = 'translateY(0)';
            }

            if (cardsRef.current) {
              const cards = cardsRef.current.querySelectorAll('.service-card');
              cards.forEach((card, i) => {
                setTimeout(() => {
                  (card as HTMLElement).style.transition = 'opacity 0.7s ease-out, transform 0.7s ease-out';
                  (card as HTMLElement).style.opacity = '1';
                  (card as HTMLElement).style.transform = 'translateY(0)';
                }, i * 150);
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
      id="repair"
      className="relative py-24 lg:py-32 playfield-grid"
      style={{ background: '#0A0A0F' }}
    >
      <div className="relative max-w-[1200px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div
          ref={headerRef}
          className="text-center mb-16"
          style={{ opacity: 0, transform: 'translateY(30px)' }}
        >
          <span className="font-orbitron text-[14px] tracking-[0.15em] text-neon-magenta uppercase block mb-4">
            WE DO A LOT MORE
          </span>
          <h2 className="font-orbitron text-[24px] sm:text-[28px] lg:text-[32px] font-bold text-electric-white leading-[1.3] max-w-[700px] mx-auto">
            THAN JUST HANG OUT, DRINK GREAT BEER AND PLAY GREAT PINBALL
          </h2>
        </div>

        {/* Service Cards */}
        <div ref={cardsRef} className="grid sm:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.label}
                className="service-card group relative p-6 lg:p-8 rounded-2xl chrome-border bg-gradient-to-br from-white/[0.03] to-transparent hover:-translate-y-1 transition-all duration-300"
                style={{ opacity: 0, transform: 'translateY(60px)' }}
              >
                <div className="flex items-start gap-5">
                  <div
                    className="flex-shrink-0 w-16 h-16 lg:w-20 lg:h-20 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: `radial-gradient(circle at 30% 30%, ${service.color}60, ${service.color}30, rgba(45,27,78,0.5))`,
                      border: `2px solid ${service.color}`,
                      boxShadow: `0 0 15px ${service.color}40`,
                    }}
                  >
                    <Icon className="w-6 h-6 lg:w-8 lg:h-8" style={{ color: service.color }} />
                  </div>

                  <div className="flex-1">
                    <h3 className="font-orbitron text-[16px] lg:text-[18px] font-semibold text-electric-white mb-2 tracking-wider">
                      {service.label}
                    </h3>
                    <p className="font-rajdhani text-[14px] lg:text-[16px] text-dim-text leading-[1.6]">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    boxShadow: `inset 0 0 30px ${service.color}15, 0 0 20px ${service.color}10`,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
