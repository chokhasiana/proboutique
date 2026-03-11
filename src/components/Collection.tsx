import React from 'react';
import { motion } from 'motion/react';
import { ProductSlider } from './ProductSlider';
import { useLiveEdit } from './LiveEditContext';

export const Collection: React.FC = () => {
  const { config } = useLiveEdit();

  return (
    <section className="py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="space-y-4">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="font-serif text-4xl md:text-6xl font-light"
            >
              The New Standard
            </motion.h2>
            <p className="max-w-md opacity-60 text-sm leading-relaxed">
              Curated pieces designed for the modern silhouette. Each garment is a testament to architectural precision and artisanal craft.
            </p>
          </div>
          <button className="text-[10px] uppercase tracking-widest font-bold border-b border-border pb-2 hover:opacity-50 transition-opacity">
            View All Products
          </button>
        </div>

        <ProductSlider products={config.products} />
      </div>
    </section>
  );
};
