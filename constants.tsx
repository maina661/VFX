
import React from 'react';
import type { Service, PortfolioItem, Testimonial } from './types';

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Contact', href: '#contact' },
];

const CameraIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gold mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
);
const FilmIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gold mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" /></svg>
);
const CalendarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gold mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
);
const DroneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gold mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-3.314 0-6 1.343-6 3s2.686 3 6 3 6-1.343 6-3-2.686-3-6-3zM5 8h.01M19 8h.01M5 16h.01M19 16h.01M12 3v2m0 14v2m-7-9H3m18 0h-2m-7-7l-1.414-1.414M17.414 6.586L16 8m-8 8l-1.414 1.414M17.414 17.414L16 16" /></svg>
);
const MagicWandIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gold mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
);


export const SERVICES: Service[] = [
  { title: 'Video Shooting', description: 'High-quality 4K/8K video capturing for any project. We use state-of-the-art equipment to bring your vision to life.', icon: <CameraIcon /> },
  { title: 'Editing', description: 'Professional video editing services, including color grading, sound design, and special effects to make your video stand out.', icon: <FilmIcon /> },
  { title: 'Event Coverage', description: 'Comprehensive coverage for weddings, corporate events, music videos, and parties, ensuring no moment is missed.', icon: <CalendarIcon /> },
  { title: 'Drone Shots', description: 'Breathtaking aerial footage captured by licensed drone pilots to give your project a unique, cinematic perspective.', icon: <DroneIcon /> },
  { title: 'Post-Production', description: 'Complete post-production workflow, from initial edits to final delivery, ensuring a polished and professional result.', icon: <MagicWandIcon /> },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  { id: 1, type: 'video', thumbnailUrl: 'https://picsum.photos/seed/v1/600/400', fullUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', title: 'Corporate Showcase', category: 'Events' },
  { id: 2, type: 'image', thumbnailUrl: 'https://picsum.photos/seed/p2/600/400', fullUrl: 'https://picsum.photos/seed/p2/1200/800', title: 'Wedding Day', category: 'Weddings' },
  { id: 3, type: 'image', thumbnailUrl: 'https://picsum.photos/seed/p3/600/400', fullUrl: 'https://picsum.photos/seed/p3/1200/800', title: 'Behind the Scenes', category: 'Music Video' },
  { id: 4, type: 'video', thumbnailUrl: 'https://picsum.photos/seed/v2/600/400', fullUrl: 'https://www.youtube.com/embed/LXb3EKWsInQ', title: 'Band Performance', category: 'Music Video' },
  { id: 5, type: 'image', thumbnailUrl: 'https://picsum.photos/seed/p4/600/400', fullUrl: 'https://picsum.photos/seed/p4/1200/800', title: 'Celebration', category: 'Parties' },
  { id: 6, type: 'image', thumbnailUrl: 'https://picsum.photos/seed/p5/600/400', fullUrl: 'https://picsum.photos/seed/p5/1200/800', title: 'Aerial View', category: 'Drone' },
];

export const TESTIMONIALS: Testimonial[] = [
    { id: 1, quote: "VFX Studio exceeded all our expectations. The wedding video is a masterpiece we'll cherish forever. Absolutely phenomenal work!", name: 'Sarah & Tom', company: 'Wedding Client', rating: 5 },
    { id: 2, quote: "The corporate video they produced for us was slick, professional, and delivered on time. The team was a pleasure to work with.", name: 'John Doe', company: 'CEO, TechCorp', rating: 5 },
    { id: 3, quote: "Our music video looks incredible! The creative vision and technical skill of VFX Studio are top-notch. Highly recommended.", name: 'The Sound Waves', company: 'Music Band', rating: 5 },
    { id: 4, quote: "They captured the energy of our launch party perfectly. The final video was dynamic and engaging. Great job!", name: 'Jane Smith', company: 'Event Manager, Innovate Inc.', rating: 4 },
];
