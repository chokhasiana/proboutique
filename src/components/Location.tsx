import React from 'react';
import { motion } from 'motion/react';
import { useLiveEdit } from './LiveEditContext';
import { MapPin, ExternalLink } from 'lucide-react';

export const Location: React.FC = () => {
  const { config } = useLiveEdit();

  return (
    <section className="py-24 px-6 md:px-12 bg-muted/30">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <span className="text-[10px] uppercase tracking-[0.5em] font-bold opacity-50">Flagship Store</span>
            <h2 className="font-serif text-4xl md:text-6xl font-light">Visit the Atelier</h2>
          </div>
          
          <div className="flex items-start gap-4">
            <MapPin className="mt-1 opacity-50" size={20} />
            <div className="space-y-4">
              <p className="font-sans text-lg md:text-xl leading-relaxed max-w-sm">
                {config.address}
              </p>
              <a 
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(config.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold border-b border-border pb-1 hover:opacity-50 transition-opacity"
              >
                Open in Google Maps <ExternalLink size={12} />
              </a>
            </div>
          </div>

          <div className="pt-8 grid grid-cols-2 gap-8">
            <div className="space-y-2">
              <h4 className="text-[8px] uppercase tracking-widest font-bold opacity-40">Hours</h4>
              <p className="text-xs tracking-wider">Mon — Sat: 10:00 - 19:00</p>
              <p className="text-xs tracking-wider">Sun: By Appointment</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-[8px] uppercase tracking-widest font-bold opacity-40">Contact</h4>
              <p className="text-xs tracking-wider">+33 1 42 66 64 64</p>
              <p className="text-xs tracking-wider">atelier@elevation.com</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="aspect-square md:aspect-video w-full grayscale hover:grayscale-0 transition-all duration-700 overflow-hidden border border-border rounded-2xl"
        >
          <iframe 
            src={config.googleMapsUrl}
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </section>
  );
};
