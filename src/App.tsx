import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Differentials from './components/Differentials';
import Services from './components/Services';
import BeforeAfter from './components/BeforeAfter';
import Benefits from './components/Benefits';
import Booking from './components/Booking';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Differentials />
        <Services />
        <BeforeAfter />
        <Benefits />
        <Reviews />
        <Booking />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
