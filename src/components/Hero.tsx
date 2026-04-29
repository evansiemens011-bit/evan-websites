import { motion } from 'motion/react';
import { Phone, ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1557429287-b2e26467fc2b?q=80&w=2000&auto=format&fit=crop"
          alt="Lush green lawn in Delta"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 bg-primary-600/20 text-primary-400 border border-primary-500/30 rounded-full text-sm font-semibold mb-6">
              Delta's #1 Rated Lawn Care
            </span>
            <h1 className="text-5xl md:text-7xl text-white font-bold mb-6 leading-tight">
              Delta’s Trusted <br /> 
              <span className="text-primary-400">Lawn Care Experts</span>
            </h1>
            <p className="text-xl text-gray-200 mb-10 max-w-lg leading-relaxed">
              Fast, affordable, and professional lawn mowing and yard maintenance in Delta, BC. We treat your yard like our own.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="btn-primary text-center text-lg flex items-center justify-center gap-2"
              >
                Get a Free Quote
                <ChevronRight size={20} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="tel:+16040000000"
                className="btn-secondary text-center text-lg flex items-center justify-center gap-2 !bg-white/10 !text-white !border-white/20 hover:!bg-white/20"
              >
                <Phone size={20} />
                Call Now
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Trust badges footer of hero */}
      <div className="absolute bottom-10 left-0 w-full z-10 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-12 text-white/60 text-sm font-medium">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
              <span>Locally Owned in Delta</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
              <span>Satisfaction Guaranteed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
              <span>Licensed & Insured</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
