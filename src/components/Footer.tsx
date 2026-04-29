import { Leaf, Facebook, Instagram, Twitter, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 pt-20 pb-10 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-primary-600 p-2 rounded-lg">
                <Leaf className="text-white h-6 w-6" />
              </div>
              <span className="text-2xl font-display font-bold text-white">
                Bros Mows
              </span>
            </div>
            <p className="leading-relaxed">
              Delta's favorite local yard care team. We provide professional, reliable, and affordable lawn maintenance for Ladner, Tsawwassen, and North Delta.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-all text-gray-300">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-all text-gray-300">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-all text-gray-300">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-xl mb-6">Quick Links</h4>
            <ul className="space-y-4 font-medium">
              <li><a href="#about" className="hover:text-primary-400 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-primary-400 transition-colors">Our Services</a></li>
              <li><a href="#why-us" className="hover:text-primary-400 transition-colors">Why Choose Us</a></li>
              <li><a href="#testimonials" className="hover:text-primary-400 transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-primary-400 transition-colors">Get a Quote</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-xl mb-6">Our Services</h4>
            <ul className="space-y-4 font-medium">
              <li>Lawn Mowing</li>
              <li>Edging & Trimming</li>
              <li>Yard Cleanups</li>
              <li>Hedge Trimming</li>
              <li>Seasonal Maintenance</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-xl mb-6">Contact Info</h4>
            <ul className="space-y-4 font-medium">
              <li className="flex items-start gap-3">
                <Phone className="text-primary-500 mt-1 flex-shrink-0" size={18} />
                <span>(604) 000-0000</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="text-primary-500 mt-1 flex-shrink-0" size={18} />
                <span>hello@brosmows.ca</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="text-primary-500 mt-1 flex-shrink-0" size={18} />
                <span>Serving Ladner, Tsawwassen & North Delta</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm tracking-wide">
          <p>© {currentYear} Bros Mows Lawn Care. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
