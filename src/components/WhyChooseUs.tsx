import { motion } from 'motion/react';
import { Target, DollarSign, Zap, CheckCircle2 } from 'lucide-react';

const reasons = [
  {
    title: 'Locally Owned',
    description: 'Based right here in Delta, BC. We know the local landscape and community needs.',
    icon: Target
  },
  {
    title: 'Affordable Pricing',
    description: 'Premium service without the premium price tag. Competitive rates for every budget.',
    icon: DollarSign
  },
  {
    title: 'Fast & Dependable',
    description: 'We show up on time, every time. Swift service so you can enjoy your yard sooner.',
    icon: Zap
  },
  {
    title: 'Satisfaction Guaranteed',
    description: "Not happy? We'll make it right. Our job isn't done until you're smiling at your lawn.",
    icon: CheckCircle2
  }
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
              Why Delta Homeowners <br />
              <span className="text-primary-600 text-3xl md:text-4xl">Chooses Bros Mows</span>
            </h2>
            <div className="space-y-8">
              {reasons.map((reason) => (
                <div key={reason.title} className="flex items-start gap-4">
                  <div className="mt-1 bg-primary-100 p-3 rounded-xl text-primary-600">
                    <reason.icon size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{reason.title}</h3>
                    <p className="text-gray-600 leading-relaxed max-w-md">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1592419044706-39796d40f98c?q=80&w=1000&auto=format&fit=crop" 
                alt="Man mowing a green lawn" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary-200/50 rounded-full blur-3xl z-0"></div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-primary-50 rounded-full blur-2xl z-0"></div>
            
            {/* Stats bubble */}
            <motion.div 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-6 -right-6 md:right-10 bg-white p-6 rounded-2xl shadow-xl z-20 border border-gray-100"
            >
              <div className="text-center">
                <span className="block text-4xl font-bold text-primary-600">100%</span>
                <span className="text-gray-500 font-medium">Local Delta Team</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
