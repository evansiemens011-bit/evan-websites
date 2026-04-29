import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Thompson',
    location: 'Tsawwassen, BC',
    text: "The Bros Mows team has been taking care of my lawn for 3 seasons now. They are always reliable, and the edging is the best I've ever seen. Highly recommend!",
    rating: 5
  },
  {
    name: 'Michael Chen',
    location: 'Ladner, BC',
    text: "Switched to Bros Mows last month and the difference is night and day. My backyard went from an overgrown mess to a clean, usable space in just one afternoon.",
    rating: 5
  },
  {
    name: 'David Wilson',
    location: 'North Delta, BC',
    text: "Professional service at a very reasonable price. I love that they are local guys. They always lock the gate when they leave, which is important for my dog.",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-primary-950 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            What Your Neighbors Say
          </motion.h2>
          <div className="flex justify-center gap-1 mb-4 text-primary-400">
            {[1, 2, 3, 4, 5].map((i) => <Star key={i} fill="currentColor" size={24} />)}
          </div>
          <p className="text-primary-200 text-lg">Trusted by homeowners across the Delta community.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl relative backdrop-blur-sm"
            >
              <Quote className="text-primary-500 absolute top-6 right-8 opacity-20" size={48} />
              <div className="flex gap-1 text-primary-400 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-primary-100 text-lg leading-relaxed mb-8 relative z-10 italic">
                "{testimonial.text}"
              </p>
              <div>
                <h4 className="font-bold text-white text-xl">{testimonial.name}</h4>
                <p className="text-primary-400 font-medium">{testimonial.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
