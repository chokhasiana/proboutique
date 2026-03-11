import React from 'react';
import { motion } from 'motion/react';
import { useLiveEdit } from './LiveEditContext';

export const AboutVision: React.FC = () => {
  const { config } = useLiveEdit();

  return (
    <section className="py-24 px-6 md:px-12 space-y-32">
      {/* About Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="aspect-[4/5] overflow-hidden rounded-2xl border border-border"
        >
          <img 
            src={config.aboutImage} 
            alt={config.aboutTitle}
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <span className="text-[10px] uppercase tracking-[0.5em] font-bold opacity-50">Our Story</span>
          <h2 className="font-serif text-4xl md:text-6xl font-light leading-tight">
            {config.aboutTitle}
          </h2>
          <p className="font-sans text-lg opacity-70 leading-relaxed max-w-md">
            {config.aboutText}
          </p>
        </motion.div>
      </div>

      {/* Vision Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="order-2 md:order-1 space-y-8"
        >
          <span className="text-[10px] uppercase tracking-[0.5em] font-bold opacity-50">The Future</span>
          <h2 className="font-serif text-4xl md:text-6xl font-light leading-tight">
            {config.visionTitle}
          </h2>
          <p className="font-sans text-lg opacity-70 leading-relaxed max-w-md">
            {config.visionText}
          </p>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="order-1 md:order-2 aspect-[4/5] overflow-hidden rounded-2xl border border-border"
        >
          <img 
            src={config.visionImage} 
            alt={config.visionTitle}
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>
    </section>
  );
};
