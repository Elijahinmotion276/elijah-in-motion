/**
 * Type declarations for Elijah In Motion Photography Business Platform
 */

export interface SocialHandles {
  instagram: string;
  tiktok: string;
}

export interface BusinessInfo {
  name: string;
  owner: string;
  location: string;
  email: string;
  phone: string;
  socials: SocialHandles;
}

export interface Equipment {
  camera: string;
  lenses: string[];
  software: string[];
  workstations?: string[];
  narrative?: string;
}

export type CategoryType = 'sports' | 'portraits' | 'nature';

export interface PortfolioItem {
  id: string;
  url: string;
  category: CategoryType;
  title: string;
  description: string;
  aspectRatio: '1:1' | '2:3' | '3:2' | '3:4' | '4:3' | '16:9';
  location?: string;
  cameraSettings?: string;
}

export interface PriceExtra {
  name: string;
  price: string;
  description?: string;
}

export interface PricingPackage {
  id: string;
  category: string;
  name: string;
  price: string; // e.g. "$15", "$25", "Contact for Pricing"
  duration?: string;
  inclusions: string[];
  locationsCount?: string;
  outfitLimit?: string;
  isPopular?: boolean;
}

export interface ClientGallery {
  id: string;
  clientName: string;
  event: string;
  date: string;
  coverUrl: string;
  dropboxUrl: string; // The URL that can be pasted later
}

export interface BookingSubmission {
  id: string;
  name: string;
  phone: string;
  email: string;
  sessionType: string;
  preferredDate: string;
  message: string;
  status: 'Unread' | 'Reviewed' | 'Confirmed' | 'Archived';
  submittedAt: string;
}

export type PageType = 'home' | 'about' | 'portfolio' | 'booking' | 'contact';

