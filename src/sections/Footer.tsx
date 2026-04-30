import { useEffect, useRef } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/lynnsarcade/',
    color: '#FF0080',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/lynnsarcade/',
    color: '#00D4FF',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
  },
  {
    name: 'Twitch',
    href: 'https://twitch.tv/lynnsarcade',
    color: '#9146FF',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z"/>
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@lynnsarcade',
    color: '#E60039',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
  },
];

const hours = [
  { day: 'Mon, Thu, Fri', time: '4pm - 12am', open: true },
  { day: 'Saturday', time: '12pm - 12am', open: true },
  { day: 'Sunday', time: '10am - 10pm', open: true },
  { day: 'Tue & Wed', time: 'CLOSED', open: false },
];

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cols = section.querySelectorAll('.footer-col');
            cols.forEach((col, i) => {
              setTimeout(() => {
                (col as HTMLElement).style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
                (col as HTMLElement).style.opacity = '1';
                (col as HTMLElement).style.transform = 'translateY(0)';
              }, i * 150);
            });

            const socials = section.querySelectorAll('.social-icon');
            socials.forEach((s, i) => {
              setTimeout(() => {
                (s as HTMLElement).style.transition = 'opacity 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
                (s as HTMLElement).style.opacity = '1';
                (s as HTMLElement).style.transform = 'scale(1)';
              }, 600 + i * 80);
            });

            observer.unobserve(section);
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={sectionRef}
      id="contact"
      className="relative"
      style={{
        background: 'repeating-linear-gradient(45deg, #0A0A0F 0px, #0A0A0F 20px, rgba(230,0,57,0.05) 20px, rgba(230,0,57,0.05) 40px)',
        borderTop: '4px solid rgba(192,192,200,0.4)',
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid lg:grid-cols-3 gap-12 lg:gap-8">
          {/* Column 1 - Location */}
          <div className="footer-col" style={{ opacity: 0, transform: 'translateY(30px)' }}>
            <span className="font-orbitron text-[14px] tracking-[0.1em] text-neon-blue uppercase block mb-4">
              LOCATION
            </span>
            <div className="flex items-start gap-2 mb-4">
              <MapPin className="w-5 h-5 text-neon-blue mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-rajdhani text-[18px] text-electric-white leading-[1.5]">
                  1760 Fremont Blvd, Suite D1
                </p>
                <p className="font-rajdhani text-[18px] text-electric-white leading-[1.5]">
                  Seaside, CA 93955
                </p>
              </div>
            </div>
            {/* Map placeholder */}
            <div className="rounded-xl overflow-hidden chrome-border aspect-video">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3193.832494736!2d-121.839!3d36.601!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8092188f5e0c2d3f%3A0x7e8f0e8f8e8f8e8f!2sLynn's%20Arcade!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lynn's Arcade Location"
              />
            </div>
          </div>

          {/* Column 2 - Hours */}
          <div className="footer-col" style={{ opacity: 0, transform: 'translateY(30px)' }}>
            <span className="font-orbitron text-[14px] tracking-[0.1em] text-neon-magenta uppercase block mb-4">
              BUSINESS HOURS
            </span>
            <div className="flex flex-col gap-3">
              {hours.map((h) => (
                <div key={h.day} className="flex items-center gap-3">
                  {h.open ? (
                    <div className="w-2 h-2 rounded-full bg-neon-blue flex-shrink-0" />
                  ) : (
                    <svg className="w-4 h-4 text-bumper-red flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  )}
                  <span className={`font-rajdhani text-[16px] ${h.open ? 'text-electric-white' : 'text-bumper-red'}`}>
                    {h.day}: {h.time}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Column 3 - Contact */}
          <div className="footer-col" style={{ opacity: 0, transform: 'translateY(30px)' }}>
            <span className="font-orbitron text-[14px] tracking-[0.1em] text-amber-gold uppercase block mb-4">
              CONTACT
            </span>

            <div className="flex items-center gap-3 mb-3">
              <Phone className="w-5 h-5 text-amber-gold" />
              <a
                href="tel:831-641-7173"
                className="font-orbitron text-[20px] text-electric-white hover:text-neon-blue transition-colors"
              >
                831-641-7173
              </a>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <Mail className="w-5 h-5 text-amber-gold" />
              <a
                href="mailto:playpinball@lynnsarcade.com"
                className="font-rajdhani text-[16px] text-neon-blue hover:underline hover:text-glow-blue transition-all"
              >
                playpinball@lynnsarcade.com
              </a>
            </div>

            {/* Social icons */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon w-10 h-10 rounded-full flex items-center justify-center chrome-border text-chrome hover:text-white transition-all duration-300"
                  style={{
                    opacity: 0,
                    transform: 'scale(0)',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor = social.color;
                    (e.currentTarget as HTMLElement).style.borderColor = social.color;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(192,192,200,0.3)';
                  }}
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>

            {/* Crew photo */}
            <div className="mt-6 rounded-xl overflow-hidden chrome-border">
              <img
                src="/crew-photo-real.jpg"
                alt="The Lynn's Arcade crew"
                className="w-full h-32 object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative h-[60px] bg-playfield border-t border-chrome/10 flex items-center justify-center overflow-hidden">
        <span className="font-pixel text-[9px] lg:text-[11px] text-dim-text tracking-wider z-10">
          © 2024 LYNN'S ARCADE -- INSERT COIN TO CONTINUE
        </span>
        {/* Rolling pinball */}
        <div
          className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full animate-roll-pinball"
          style={{
            background: 'radial-gradient(circle at 30% 30%, #F0F0F5, #C0C0C8, #606068, #1A1A20)',
          }}
        />
      </div>
    </footer>
  );
}
