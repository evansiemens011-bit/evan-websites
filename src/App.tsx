import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import ServiceArea from './components/ServiceArea';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Phone } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen relative">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Testimonials />
        <ServiceArea />
        <Contact />
      </main>
      <Footer />

      {/* Mobile Floating Quick Call Button */}
      <motion.a
        href="tel:+16040000000"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
        className="fixed bottom-6 right-6 z-40 md:hidden bg-primary-600 text-white p-4 rounded-full shadow-2xl flex items-center justify-center border-4 border-white active:scale-95 transition-transform"
      >
        <Phone size={28} />
      </motion.a>
    </div>
  );
}

