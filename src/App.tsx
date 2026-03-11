import React from 'react';
import { ThemeProvider } from './components/ThemeProvider';
import { LiveEditProvider, useLiveEdit } from './components/LiveEditContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Collection } from './components/Collection';
import { AboutVision } from './components/AboutVision';
import { Location } from './components/Location';
import { LiveEditPanel } from './components/LiveEditPanel';
import { motion } from 'motion/react';

const Footer: React.FC = () => {
  const { config } = useLiveEdit();
  return (
    <footer className="py-24 px-6 md:px-12 border-t border-border">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2 space-y-8">
          <h3 className="font-serif text-3xl tracking-widest uppercase">{config.boutiqueName}</h3>
          <p className="max-w-xs opacity-50 text-xs leading-relaxed tracking-wider">
            A digital-first fashion house dedicated to the avant-garde. Redefining luxury through the lens of modern technology and timeless craftsmanship.
          </p>
        </div>
        <div className="space-y-6">
          <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold">Navigation</h4>
          <ul className="space-y-4 text-xs opacity-60 tracking-widest">
            <li><a href="#" className="hover:opacity-100 transition-opacity">Collections</a></li>
            <li><a href="#" className="hover:opacity-100 transition-opacity">Archive</a></li>
            <li><a href="#" className="hover:opacity-100 transition-opacity">About</a></li>
            <li><a href="#" className="hover:opacity-100 transition-opacity">Contact</a></li>
          </ul>
        </div>
        <div className="space-y-6">
          <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold">Newsletter</h4>
          <div className="flex border-b border-border pb-2">
            <input 
              type="email" 
              placeholder="Email Address" 
              className="bg-transparent text-xs w-full focus:outline-none tracking-widest"
            />
            <button className="text-[10px] uppercase tracking-widest font-bold ml-4">Join</button>
          </div>
          <p className="text-[8px] opacity-40 uppercase tracking-widest">By joining you agree to our privacy policy.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-border/30 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[8px] opacity-30 uppercase tracking-[0.4em]">© 2026 {config.boutiqueName.toUpperCase()} STUDIO. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-8 text-[8px] opacity-30 uppercase tracking-[0.4em]">
          <a href="#" className="hover:opacity-100">Instagram</a>
          <a href="#" className="hover:opacity-100">Twitter</a>
          <a href="#" className="hover:opacity-100">Vimeo</a>
        </div>
      </div>
    </footer>
  );
};

const MainContent: React.FC = () => {
  const { isLoading } = useLiveEdit();

  if (isLoading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-bg text-fg">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-px bg-fg/20 animate-pulse" />
          <span className="text-[10px] uppercase tracking-[0.5em] font-bold opacity-50">Initializing Engine</span>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="min-h-screen selection:bg-fg selection:text-bg"
    >
      <Header />
      <main>
        <Hero />
        <Collection />
        <AboutVision />
        <Location />
        
        {/* Featured Quote Section */}
        <section className="py-48 px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto space-y-12"
          >
            <h2 className="font-serif text-3xl md:text-5xl italic font-light leading-relaxed">
              "Fashion is not just what you wear, it is the architecture of your identity in the digital age."
            </h2>
            <div className="flex flex-col items-center gap-4">
              <div className="w-px h-12 bg-border" />
              <span className="text-[10px] uppercase tracking-[0.5em] font-bold opacity-50">The Creative Director</span>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
      <LiveEditPanel />
    </motion.div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <LiveEditProvider>
        <MainContent />
      </LiveEditProvider>
    </ThemeProvider>
  );
}
