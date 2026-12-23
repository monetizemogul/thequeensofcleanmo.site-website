export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  basePrice: number;
  durationMinutes: number;
  keywords: string[];
  localHeadings: string[];
  features: string[];
  fullText?: string;
  category: "residential" | "commercial" | "specialty";
}

export interface Booking {
  id: string;
  serviceId: string;
  date: string;
  timeSlot: string;
  frequency: "one-time" | "weekly" | "bi-weekly" | "monthly";
  homeSize: "apt" | "medium" | "large" | "estate"; // for residential
  roomsCount: number;
  bathroomsCount: number;
  price: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  zipCode: string;
  specialInstructions?: string;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  author: string;
  rating: number;
  text: string;
  location: string;
  serviceType: string;
  date: string;
  verified: boolean;
}

export interface BeforeAfterPair {
  id: string;
  title: string;
  description: string;
  beforeImg: string;
  afterImg: string;
  category: string;
}

export interface CoverageArea {
  city: string;
  state: string;
  region: string;
  zipCodes: string[];
  commercialFocus: boolean;
}
