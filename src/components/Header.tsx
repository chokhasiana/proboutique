import React from 'react';
import { motion } from 'motion/react';
import { useTheme } from './ThemeProvider';
import { useLiveEdit } from './LiveEditContext';
import { Menu, Search, ShoppingBag, Sun, Moon } from 'lucide-react';

export const Header: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const { config } = useLiveEdit();

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-6 py-8 md:px-12 flex justify-between items-center mix-blend-difference text-white">
      <div className="flex items-center gap-8">
        <button className="hover:opacity-50 transition-opacity">
          <Menu size={20} />
        </button>
        <button className="hidden md:block hover:opacity-50 transition-opacity">
          <Search size={20} />
        </button>
      </div>

      <div className="absolute left-1/2 -translate-x-1/2">
        <motion.div 
          key={config.boutiqueName + config.logoUrl}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center"
        >
          {config.logoUrl ? (
            <img 
              src={config.logoUrl} 
              alt={config.boutiqueName} 
              className="h-24 w-auto object-contain mb-2 invert"
              referrerPolicy="no-referrer"
            />
          ) : (
            <span className="font-serif text-3xl tracking-[0.2em] font-light uppercase">
              {config.boutiqueName}
            </span>
          )}
          <div className="h-px w-8 bg-white/30 mt-1" />
        </motion.div>
      </div>

      <div className="flex items-center gap-8">
        <button className="hover:opacity-50 transition-opacity relative">
          <ShoppingBag size={20} />
          <span className="absolute -top-1 -right-1 text-[8px] bg-white text-black rounded-full w-3 h-3 flex items-center justify-center font-bold">0</span>
        </button>
      </div>
    </header>
  );
};
