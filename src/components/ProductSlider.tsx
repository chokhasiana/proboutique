import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '../types';

interface ProductSliderProps {
  products: Product[];
}

export const ProductSlider: React.FC<ProductSliderProps> = ({ products }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' 
        ? scrollLeft - clientWidth / 2 
        : scrollLeft + clientWidth / 2;
      
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative group">
      <div 
        ref={scrollRef}
        className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 md:gap-8 pb-12"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="flex-none w-[70%] md:w-[30%] snap-start"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-muted group/item">
              <img 
                src={product.image} 
                alt={product.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover/item:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/item:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <button className="bg-white text-black px-6 py-2 text-xs uppercase tracking-widest font-semibold">
                  View Detail
                </button>
              </div>
            </div>
            <div className="mt-6 space-y-1">
              <p className="text-[10px] uppercase tracking-widest opacity-50 font-semibold">{product.category}</p>
              <h3 className="font-serif text-xl md:text-2xl font-light">{product.title}</h3>
              <p className="font-sans text-sm tracking-tighter mb-2">{product.price}</p>
              {product.description && (
                <p className="text-[10px] opacity-40 leading-relaxed line-clamp-2 group-hover:opacity-100 transition-opacity">
                  {product.description}
                </p>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Controls */}
      <div className="hidden md:flex absolute top-1/2 -translate-y-1/2 -left-6 -right-6 justify-between pointer-events-none">
        <button 
          onClick={() => scroll('left')}
          className="pointer-events-auto w-12 h-12 rounded-full border border-border flex items-center justify-center hover:bg-fg hover:text-bg transition-colors backdrop-blur-sm"
        >
          <ChevronLeft size={20} />
        </button>
        <button 
          onClick={() => scroll('right')}
          className="pointer-events-auto w-12 h-12 rounded-full border border-border flex items-center justify-center hover:bg-fg hover:text-bg transition-colors backdrop-blur-sm"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};
