import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';

const communities = [
  'Ladner', 'Tsawwassen', 'North Delta', 
  'Beach Grove', 'Boundry Bay', 'Westham Island',
  'English Bluff', 'Tilbury'
];

export default function ServiceArea() {
  return (
    <section id="service-area" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-50 rounded-[3rem] p-8 md:p-16 overflow-hidden relative">
          <div className="flex flex-col lg:flex-row items-center gap-12 relative z-10">
            <div className="lg:w-1/2">
              <div className="flex items-center gap-2 text-primary-600 font-bold mb-4">
                <MapPin size={20} />
                <span className="uppercase tracking-widest text-sm text-primary-700">Service Area</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Serving All Of <span className="text-primary-600">Delta, BC</span>
              </h2>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                We are proud to serve our local community. Whether you're in South Delta or North Delta, our teams are ready to help keep your yard beautiful.
              </p>
              
              <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                {communities.map((area) => (
                  <div key={area} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                    <span className="text-gray-700 font-medium">{area}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 p-6 bg-white rounded-2xl border border-gray-200 shadow-sm inline-block">
                <p className="text-gray-600 font-medium">Don't see your neighborhood?</p>
                <a href="#contact" className="text-primary-600 font-bold hover:underline decoration-2 underline-offset-4">
                  Ask if we can come to you!
                </a>
              </div>
            </div>

            <div className="lg:w-1/2 w-full h-[400px] rounded-3xl overflow-hidden relative shadow-lg">
              {/* This would ideally be a Google map, but using a themed placeholder for now */}
              <img 
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1000&auto=format&fit=crop" 
                alt="Map of Delta BC area landscape" 
                className="w-full h-full object-cover grayscale opacity-50 contrast-125"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary-600/10 mix-blend-multiply"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white p-6 rounded-full shadow-2xl border-4 border-primary-100 flex items-center justify-center animate-bounce">
                  <MapPin size={48} className="text-primary-600" />
                </div>
              </div>
              <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-primary-500 rounded-full shadow-lg ring-8 ring-primary-500/20"></div>
              <div className="absolute bottom-1/3 right-1/4 w-4 h-4 bg-primary-500 rounded-full shadow-lg ring-8 ring-primary-500/20"></div>
              <div className="absolute top-1/2 right-1/2 w-4 h-4 bg-primary-500 rounded-full shadow-lg ring-8 ring-primary-500/20"></div>
            </div>
          </div>
          
          {/* Decorative background leaf */}
          <div className="absolute -bottom-20 -right-20 opacity-5 pointer-events-none">
            <MapPin size={400} />
          </div>
        </div>
      </div>
    </section>
  );
}
