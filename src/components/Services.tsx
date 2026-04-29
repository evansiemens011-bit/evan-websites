import { motion } from 'motion/react';
import { Scissors, Sprout, Wind, Shovel, Calendar, ChevronRight, Leaf } from 'lucide-react';

const services = [
  {
    title: 'Lawn Mowing',
    description: 'Precision mowing with professional equipment and clipping removal or mulching.',
    icon: Scissors,
    image: 'https://images.unsplash.com/photo-1592419044706-39796d40f98c?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'Edging & Trimming',
    description: 'Sharp, clean lines along driveways, walkways, and garden beds for a finished look.',
    icon: Sprout,
    image: 'https://images.unsplash.com/photo-1558905230-0c464e837d7a?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'Yard Cleanups',
    description: 'Seasonal debris removal, branch clearing, and general yard tidying for a fresh start.',
    icon: Wind,
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'Hedge Trimming',
    description: 'Professional shaping and maintenance of hedges and bushes to maintain property value.',
    icon: Shovel,
    image: 'https://images.unsplash.com/photo-1599685315640-9ce50450b27c?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'Seasonal Maintenance',
    description: 'Year-round care plans including fertilizing, aeration, and winter prep.',
    icon: Calendar,
    image: 'https://images.unsplash.com/photo-1523301343968-6a6ebf63c672?q=80&w=600&auto=format&fit=crop'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
          >
            Professional Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            We offer a full range of yard maintenance services to keep your property looking its absolute best throughout the year.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-100 group"
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-primary-600 p-2 rounded-xl text-white">
                  <service.icon size={24} />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                <a href="#contact" className="text-primary-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                  Get Started <ChevronRight size={16} />
                </a>
              </div>
            </motion.div>
          ))}
          
          {/* Custom Card for "All Services" */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="bg-primary-900 rounded-2xl p-8 flex flex-col justify-center text-white relative overflow-hidden"
          >
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-4">Custom Yard Plans?</h3>
              <p className="text-primary-100 mb-8 leading-relaxed">
                Need something specific that isn't listed? We handle specialized requests and full custom maintenance schedules.
              </p>
              <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="w-full py-4 bg-white text-primary-900 rounded-xl font-bold hover:bg-primary-50 transition-colors">
                Request Custom Quote
              </button>
            </div>
            <div className="absolute -bottom-10 -right-10 opacity-10">
              <Leaf size={200} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
