export interface Hackathon {
  id: string;
  name: string;
  source: 'devpost' | 'mlh' | 'eventbrite' | 'manual';
  sourceUrl: string;
  registrationUrl: string | null;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  dateStart: string;
  dateEnd: string;
  topics: string[];
  description: string;
  accommodationProvided: 'yes' | 'no' | 'unknown';
  accommodationNotes: string;
  travelEstimateEur: number | null;
  cheapestTravelMode: 'bus' | 'train' | 'flight' | null;
  totalEstimatedCostEur: number | null;
  isBookmarked: boolean;
  scrapedAt: string;
}

export interface TravelEstimate {
  hackathonId: string;
  mode: 'bus' | 'train' | 'budget_flight';
  provider: string;
  estimatedPriceEur: number;
  estimatedDurationHours: number;
  bookingUrl: string;
}

export interface Project {
  id: string;
  title: string;
  source: 'hackaday' | 'github' | 'instructables' | 'manual';
  sourceUrl: string;
  description: string;
  thumbnailUrl: string | null;
  category: 'security' | 'hardware' | 'science' | 'ai' | 'music' | 'software';
  tags: string[];
  hasBom: boolean;
  estimatedBomCostEur: number | null;
  isBookmarked: boolean;
  scrapedAt: string;
}

export interface BomItem {
  projectId: string;
  componentName: string;
  quantity: number;
  specifications: string;
  estimatedPriceEur: number | null;
  mouserUrl: string;
  digikeyUrl: string;
  aliexpressUrl: string;
}

export interface ScrapeLogEntry {
  source: string;
  type: 'hackathon' | 'project';
  timestamp: string;
  itemsFound: number;
  status: 'success' | 'error';
  error?: string;
}

export type HackathonFilters = {
  country?: string;
  maxCostEur?: number;
  accommodationOnly?: boolean;
  bookmarkedOnly?: boolean;
  search?: string;
};

export type ProjectFilters = {
  category?: Project['category'];
  maxBomCostEur?: number;
  bookmarkedOnly?: boolean;
  search?: string;
};
