import React from 'react';
import { motion } from 'motion/react';
import { useLiveEdit } from './LiveEditContext';

export const Hero: React.FC = () => {
  const { config } = useLiveEdit();
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax effect simulation */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img 
          src={config.heroImage} 
          alt="Hero"
          className="w-full h-full object-cover opacity-60 grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg" />
      </motion.div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <span className="text-[10px] uppercase tracking-[0.5em] mb-4 block font-bold opacity-70">
            Spring Summer 2026
          </span>
          <h1 className="font-serif text-6xl md:text-9xl font-light leading-tight mb-8 tracking-tighter">
            {config.heroTitle}
          </h1>
          <p className="font-sans text-sm md:text-lg max-w-md mx-auto opacity-80 leading-relaxed tracking-wide">
            {config.heroSubtitle}
          </p>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-12 px-10 py-4 border border-border text-xs uppercase tracking-[0.3em] font-semibold hover:bg-fg hover:text-bg transition-colors"
          >
            Explore Collection
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[8px] uppercase tracking-widest opacity-40">Scroll</span>
        <div className="w-px h-12 bg-border" />
      </motion.div>
    </section>
  );
};
