export interface Tour {
  slug: string;
  title: string;
  destination: string;
  region: "Domestic" | "International";
  airportCode: string;
  durationDays: number;
  priceFrom: number;
  discountPrice?: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  gradient: string;
  hotelTier: string;
  highlights: string[];
  included: string[];
  excluded: string[];
  itinerary: { day: number; title: string; description: string }[];
  faqs: { question: string; answer: string }[];
}

export interface Destination {
  slug: string;
  name: string;
  airportCode: string;
  region: "Domestic" | "International";
  gradient: string;
  packageCount: number;
  priceFrom: number;
}

export interface Testimonial {
  name: string;
  city: string;
  rating: number;
  quote: string;
}
