import { motion } from 'motion/react';
import { Mail, Phone, Send, Clock, User, MessageCircle } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your interest! This is a demo form. In a real app, this would send an email to Bros Mows.');
  };

  return (
    <section id="contact" className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
              Get Your <span className="text-primary-600">Free Quote</span> Today
            </h2>
            <p className="text-xl text-gray-600 mb-12 leading-relaxed">
              Ready to have the best lawn on the block? Fill out the form or give us a call. We usually respond to online inquiries within 2 hours!
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 text-primary-600 transition-colors group-hover:bg-primary-600 group-hover:text-white">
                  <Phone size={28} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-1">Call or Text</p>
                  <a href="tel:+16040000000" className="text-2xl font-bold text-gray-900 hover:text-primary-600">(604) 000-0000</a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 text-primary-600 transition-colors group-hover:bg-primary-600 group-hover:text-white">
                  <Mail size={28} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-1">Email Us</p>
                  <a href="mailto:hello@brosmows.ca" className="text-2xl font-bold text-gray-900 hover:text-primary-600">hello@brosmows.ca</a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 text-primary-600 transition-colors group-hover:bg-primary-600 group-hover:text-white">
                  <Clock size={28} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-1">Response Time</p>
                  <p className="text-2xl font-bold text-gray-900">Same Day Guarantee</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-gray-100 relative">
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-bold text-gray-700 ml-1">Your Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                      type="text" 
                      id="name"
                      required
                      placeholder="John Doe"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                      type="email" 
                      id="email"
                      required
                      placeholder="john@example.com"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-bold text-gray-700 ml-1">How can we help?</label>
                  <div className="relative">
                    <MessageCircle className="absolute left-4 top-4 text-gray-400" size={20} />
                    <textarea 
                      id="message"
                      required
                      rows={4}
                      placeholder="Tell us about your yard needs..."
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      onChange={(e) => setFormState({...formState, message: e.target.value})}
                    ></textarea>
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full py-5 bg-primary-600 text-white rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-primary-700 transition-all hover:scale-[1.02] shadow-lg shadow-primary-600/30"
                >
                  <Send size={20} />
                  Request Free Quote
                </button>
              </form>
              
              {/* Background gradient blur */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary-100/50 blur-3xl -z-10 rounded-full"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
