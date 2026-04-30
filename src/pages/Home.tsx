import Navigation from '../components/Navigation';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Services from '../sections/Services';
import Pricing from '../sections/Pricing';
import GamesEvents from '../sections/GamesEvents';
import StreamMerch from '../sections/StreamMerch';
import Footer from '../sections/Footer';

export default function Home() {
  return (
    <div className="relative bg-playfield min-h-screen overflow-x-hidden">
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Pricing />
      <GamesEvents />
      <StreamMerch />
      <Footer />
    </div>
  );
}
