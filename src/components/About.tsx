import { motion } from 'motion/react';
import { Users, Heart, ShieldCheck, MapPin } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h4 className="text-primary-600 font-bold uppercase tracking-widest text-sm mb-4">Local Experts</h4>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-display">
                Local Guys, <span className="text-primary-600">Professional Results</span>
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Bros Mows started with a simple mission: to provide the Delta community with yard care they can actually rely on. We're not just some large corporation—we're local neighbors who take pride in every blade of grass we trim.
              </p>
              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                Serving Ladner, Tsawwassen, and North Delta, our small but dedicated team emphasizes attention to detail and friendly service. Whether it's a quick weekly mow or a full spring cleanup, we bring the same level of passion and care to every property.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: Users, text: 'Local Hardworking Team' },
                  { icon: Heart, text: 'Attention to Detail' },
                  { icon: ShieldCheck, text: 'Licensed & Insured' },
                  { icon: MapPin, text: 'Serving all of Delta BC' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="bg-primary-50 p-3 rounded-xl text-primary-600">
                      <item.icon size={24} />
                    </div>
                    <span className="font-bold text-gray-800">{item.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2 relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img 
                  src="https://images.unsplash.com/photo-1558905230-0c464e837d7a?q=80&w=400&auto=format&fit=crop" 
                  alt="Trimming edges" 
                  className="rounded-3xl h-64 w-full object-cover shadow-lg"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=400&auto=format&fit=crop" 
                  alt="Garden beds" 
                  className="rounded-3xl h-80 w-full object-cover shadow-lg"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-4 pt-12">
                <img 
                  src="https://images.unsplash.com/photo-1592419044706-39796d40f98c?q=80&w=400&auto=format&fit=crop" 
                  alt="Mowing lawn" 
                  className="rounded-3xl h-80 w-full object-cover shadow-lg"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src="https://images.unsplash.com/photo-1599685315640-9ce50450b27c?q=80&w=400&auto=format&fit=crop" 
                  alt="Professional equipment" 
                  className="rounded-3xl h-64 w-full object-cover shadow-lg"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            
            {/* Experience badge */}
            <div className="absolute -bottom-6 -right-6 md:right-12 bg-primary-600 p-8 rounded-full shadow-xl z-20 text-white flex flex-col items-center justify-center aspect-square border-8 border-white">
              <span className="text-3xl font-bold leading-none">100+</span>
              <span className="text-xs font-bold uppercase tracking-tight text-center">Happy <br /> Clients</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
