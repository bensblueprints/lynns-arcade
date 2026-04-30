import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X } from 'lucide-react';

const navLinksLeft = [
  { label: 'HOME', href: '/' },
  { label: 'ABOUT', href: '/about' },
  { label: 'HISTORY', href: '/history' },
];

const navLinksRight = [
  { label: 'SERVICE', href: '/repair' },
  { label: 'EVENTS', href: '/events' },
  { label: 'LINKS', href: '/links' },
];

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    nav.style.opacity = '0';
    nav.style.transform = 'translateY(-20px)';
    requestAnimationFrame(() => {
      nav.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
      nav.style.opacity = '1';
      nav.style.transform = 'translateY(0)';
    });
  }, []);

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 h-[72px]"
        style={{
          background: 'linear-gradient(to bottom, rgba(10,10,15,0.95) 0%, rgba(10,10,15,0.7) 60%, transparent 100%)',
          borderBottom: '1px solid rgba(192,192,200,0.15)',
        }}
      >
        <div className="max-w-[1400px] mx-auto h-full flex items-center justify-between px-6 lg:px-12">
          {/* Left Nav - Desktop */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinksLeft.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className={`relative px-4 py-2 font-orbitron text-[13px] tracking-[0.12em] transition-all duration-200 group ${
                  location.pathname === link.href ? 'text-neon-blue' : 'text-chrome hover:text-neon-blue'
                }`}
                style={{ clipPath: 'polygon(0 100%, 10% 0, 90% 0, 100% 100%)' }}
              >
                <span className="absolute inset-0 bg-gradient-to-t from-neon-blue/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" style={{ clipPath: 'polygon(0 100%, 10% 0, 90% 0, 100% 100%)' }} />
                <span className="relative">{link.label}</span>
              </Link>
            ))}
          </div>

          {/* Center Logo */}
          <Link to="/" className="flex flex-col items-center">
            {isHome ? (
              <>
                <span className="font-orbitron text-[18px] lg:text-[22px] font-bold text-electric-white tracking-[0.08em] text-glow-blue">
                  LYNN'S ARCADE
                </span>
                <span className="font-pixel text-[9px] lg:text-[11px] text-neon-magenta tracking-[0.1em] mt-0.5">
                  38 GAMES -- FREE PLAY
                </span>
              </>
            ) : (
              <img src="/logo.jpg" alt="Lynn's Arcade" className="h-12 w-auto" />
            )}
          </Link>

          {/* Right Nav - Desktop */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinksRight.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className={`relative px-4 py-2 font-orbitron text-[13px] tracking-[0.12em] transition-all duration-200 group ${
                  location.pathname === link.href ? 'text-neon-magenta' : 'text-chrome hover:text-neon-magenta'
                }`}
                style={{ clipPath: 'polygon(0 100%, 10% 0, 90% 0, 100% 100%)' }}
              >
                <span className="absolute inset-0 bg-gradient-to-t from-neon-magenta/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" style={{ clipPath: 'polygon(0 100%, 10% 0, 90% 0, 100% 100%)' }} />
                <span className="relative">{link.label}</span>
              </Link>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden p-2 text-chrome hover:text-neon-blue transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-playfield/95 backdrop-blur-md flex flex-col items-center justify-center gap-6">
          {[...navLinksLeft, ...navLinksRight].map((link) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={() => setMenuOpen(false)}
              className={`font-orbitron text-xl tracking-[0.15em] transition-colors ${
                location.pathname === link.href ? 'text-neon-blue' : 'text-electric-white hover:text-neon-blue'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
