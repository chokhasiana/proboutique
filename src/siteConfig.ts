import { SiteConfig } from './types';

export const siteConfig: SiteConfig = {
  theme: 'industrial', // 'industrial' | 'minimalist'
  boutiqueName: 'ÉLÉVATION',
  logoUrl: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=100&auto=format&fit=crop', // Placeholder for a dynamic logo
  heroTitle: 'Digital Couture',
  heroSubtitle: 'The intersection of high-fashion and technical precision.',
  heroImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop',
  address: '124 Rue du Faubourg Saint-Honoré, 75008 Paris, France',
  googleMapsUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.215934506868!2d2.3113!3d48.8719!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66fc4f6f0f0f1%3A0x1c0b0b0b0b0b0b0b!2sRue%20du%20Faubourg%20Saint-Honor%C3%A9%2C%2075008%20Paris%2C%20France!5e0!3m2!1sen!2sus!4v1625000000000!5m2!1sen!2sus',
  aboutTitle: 'The Atelier Spirit',
  aboutText: 'Founded on the principles of architectural integrity and fluid motion, our atelier serves as a laboratory for the future of fashion. We believe in garments that empower the individual while respecting the heritage of craft.',
  aboutImage: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1200&auto=format&fit=crop',
  visionTitle: 'Digital Couture Vision',
  visionText: 'Our vision is to merge the tactile world of high-fashion with the infinite possibilities of digital expression. We create for the boundary-pushers, the dreamers, and the architects of tomorrow.',
  visionImage: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1200&auto=format&fit=crop',
  products: [
    {
      id: '1',
      title: 'Sculptural Blazer',
      price: '$2,400',
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop',
      category: 'Outerwear',
      description: 'A masterpiece of architectural tailoring, featuring sharp lines and a structured silhouette.'
    },
    {
      id: '2',
      title: 'Silk Drape Trousers',
      price: '$1,200',
      image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=800&auto=format&fit=crop',
      category: 'Bottoms',
      description: 'Fluid motion captured in premium silk, designed for effortless elegance.'
    },
    {
      id: '3',
      title: 'Asymmetric Knit',
      price: '$850',
      image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=800&auto=format&fit=crop',
      category: 'Knitwear',
      description: 'Deconstructed luxury with a modern edge, crafted from ultra-fine merino wool.'
    },
    {
      id: '4',
      title: 'Monolith Boots',
      price: '$1,800',
      image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=800&auto=format&fit=crop',
      category: 'Footwear',
      description: 'Brutalist design meets superior comfort in these hand-crafted leather boots.'
    },
    {
      id: '5',
      title: 'Obsidian Clutch',
      price: '$3,200',
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop',
      category: 'Accessories',
      description: 'A sculptural accessory carved from premium leather with a high-gloss finish.'
    }
  ]
};
