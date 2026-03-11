export type ThemeMode = 'industrial' | 'minimalist' | 'obsidian' | 'ivory';

export interface Product {
  id: string;
  title: string;
  price: string;
  image: string;
  category: string;
  description: string;
}

export interface SiteConfig {
  theme: ThemeMode;
  logoUrl: string;
  boutiqueName: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  address: string;
  googleMapsUrl: string;
  aboutTitle: string;
  aboutText: string;
  aboutImage: string;
  visionTitle: string;
  visionText: string;
  visionImage: string;
  products: Product[];
}
