// FIX: Import React to make React types like React.ReactNode available in this file.
import React from 'react';

export interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface PortfolioItem {
  id: number;
  type: 'image' | 'video';
  thumbnailUrl: string;
  fullUrl: string; // URL for lightbox (image or video embed)
  title: string;
  category: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  name: string;
  company: string;
  rating: number;
}
