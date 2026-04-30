import { useEffect, useRef } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../sections/Footer';

export default function HistoryPage() {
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
            WHY PINBALL?
          </h1>
          <p className="font-orbitron text-[14px] lg:text-[16px] text-chrome tracking-[0.15em] uppercase mt-2">
            THE HISTORY & THE DRAW
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="relative py-16 lg:py-24">
        <div ref={contentRef} className="max-w-[900px] mx-auto px-6 lg:px-12">
          {/* Intro */}
          <div className="animate-in mb-16" style={{ opacity: 0, transform: 'translateY(30px)' }}>
            <p className="font-rajdhani text-[18px] lg:text-[20px] text-electric-white/90 leading-[1.8]">
              Playing pinball is an exciting and rewarding experience that offers numerous benefits 
              and reasons to give it a try. Regardless of solo play or league play, the game itself 
              is a constant test of one's own ability, skill, and willingness to learn and practice.
            </p>
            <p className="font-rajdhani text-[18px] lg:text-[20px] text-electric-white/90 leading-[1.8] mt-4">
              To some, this game is steeped in nostalgia. Going back to the 1930s, these games come in an 
              endless array of themes, mechanics, styles, and game-play.
            </p>
            <p className="font-rajdhani text-[18px] lg:text-[20px] text-electric-white/90 leading-[1.8] mt-4">
              This page will introduce the new player to the history and draw of this timeless hobby as well 
              as introduce seasoned players to some fun facts and elements that they might not know. Enjoy!
            </p>
          </div>

          {/* Section 1: Pinball Was Illegal */}
          <div className="animate-in mb-16 p-6 lg:p-8 rounded-2xl chrome-border bg-gradient-to-br from-white/[0.03] to-transparent" style={{ opacity: 0, transform: 'translateY(30px)' }}>
            <h2 className="font-orbitron text-[20px] lg:text-[24px] font-bold text-neon-blue mb-4">
              PINBALL WAS ILLEGAL
            </h2>
            <p className="font-rajdhani text-[16px] lg:text-[18px] text-electric-white/90 leading-[1.7]">
              Pinball was illegal in some parts of the United States during the 20th century, 
              particularly from the 1940s to the 1970s, due to concerns about its association with 
              gambling and organized crime. In the eyes of authorities, pinball machines were often 
              seen as a form of gambling because they awarded replays or prizes based on a player's 
              skill and score. To address these concerns, various cities and states implemented bans 
              on pinball machines. However, these bans gradually began to be lifted as the perception 
              of pinball shifted from a gambling device to a legitimate form of entertainment and 
              skill-based gaming.
            </p>
          </div>

          {/* Section 2: The Greatest Shot */}
          <div className="animate-in mb-16 p-6 lg:p-8 rounded-2xl chrome-border bg-gradient-to-br from-white/[0.03] to-transparent" style={{ opacity: 0, transform: 'translateY(30px)' }}>
            <h2 className="font-orbitron text-[20px] lg:text-[24px] font-bold text-neon-magenta mb-4">
              THE GREATEST SHOT EVER TAKEN
            </h2>
            <blockquote className="font-rajdhani text-[16px] lg:text-[18px] text-electric-white/90 leading-[1.7] italic border-l-4 border-neon-magenta pl-4">
              "Calling his shots is what Robert Sharpe is known for. In 1976, as the New York City 
              Council reexamined the city's ban on pinball as gambling, Sharpe testified that the 
              game involves more skill than luck. After he successfully called several shots on a 
              machine of the council's choosing, the officials had seen enough. They voted unanimously 
              to lift the ban, and then-mayor Abraham Beame signed it into law."
              <cite className="block mt-2 not-italic font-orbitron text-[13px] text-chrome tracking-wider">
                — ON WISCONSIN MAGAZINE
              </cite>
            </blockquote>
          </div>

          {/* Section 3: Sound */}
          <div className="animate-in mb-16 p-6 lg:p-8 rounded-2xl chrome-border bg-gradient-to-br from-white/[0.03] to-transparent" style={{ opacity: 0, transform: 'translateY(30px)' }}>
            <h2 className="font-orbitron text-[20px] lg:text-[24px] font-bold text-amber-gold mb-4">
              THE BEAUTY OF SIGHT AND SOUND
            </h2>
            <p className="font-rajdhani text-[16px] lg:text-[18px] text-electric-white/90 leading-[1.7]">
              The advancement of sound in pinball games has seen significant improvements over the 
              years. Initially, early pinball machines had simple, basic sound effects produced by 
              mechanical bells and chimes. However, with technological advancements, sound in pinball 
              games has evolved:
            </p>
            <p className="font-rajdhani text-[16px] lg:text-[18px] text-electric-white/90 leading-[1.7] mt-4">
              Newer machines have full video capability as well as full soundtracks, the same as any 
              movie (and often pulled from that movie). And much like movies and modern video games, 
              pinball sound and video is both dynamic and interactive and will change the entire 
              atmosphere and mood of a game.
            </p>
          </div>

          {/* Section 4: Modern Age */}
          <div className="animate-in mb-16 p-6 lg:p-8 rounded-2xl chrome-border bg-gradient-to-br from-white/[0.03] to-transparent" style={{ opacity: 0, transform: 'translateY(30px)' }}>
            <h2 className="font-orbitron text-[20px] lg:text-[24px] font-bold text-neon-blue mb-4">
              FROM HUMBLE BEGINNINGS TO THE MODERN AGE
            </h2>
            <p className="font-rajdhani text-[16px] lg:text-[18px] text-electric-white/90 leading-[1.7]">
              What do you think of when you imagine a game of pinball? To many, it is the relentless 
              dinging of the bumpers and the numbers advancing on the scoreboard. That description does, 
              essentially, describe the early machines that relied on mechanical components.
            </p>
            <p className="font-rajdhani text-[16px] lg:text-[18px] text-electric-white/90 leading-[1.7] mt-4">
              As time and technology progressed, modern games now include branching story-lines, 
              cinematic cutscenes, as well as complex mechanics and endless ways to control and aim 
              the ball(s). This series covers the history of the technological aspects of the game we love.
            </p>
          </div>

          {/* Section 5: Popular Culture */}
          <div className="animate-in mb-16 p-6 lg:p-8 rounded-2xl chrome-border bg-gradient-to-br from-white/[0.03] to-transparent" style={{ opacity: 0, transform: 'translateY(30px)' }}>
            <h2 className="font-orbitron text-[20px] lg:text-[24px] font-bold text-neon-magenta mb-4">
              POPULAR CULTURE
            </h2>
            <p className="font-rajdhani text-[16px] lg:text-[18px] text-electric-white/90 leading-[1.7]">
              Pinball has had a lasting impact on popular culture through appearances in movies, 
              music, and arcades, as well as the rise of digital versions, competitive play, and 
              dedicated museums.
            </p>
          </div>

          {/* Godzilla Character */}
          <div className="animate-in flex justify-center" style={{ opacity: 0, transform: 'translateY(30px)' }}>
            <img src="/godzilla.png" alt="Godzilla pinball art" className="max-w-[300px] w-full h-auto" />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
