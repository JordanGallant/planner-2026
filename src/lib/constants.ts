export const UTRECHT = { lat: 52.0907, lng: 5.1214 };

export const EUROPEAN_COUNTRIES = [
  'Austria', 'Belgium', 'Bulgaria', 'Croatia', 'Czech Republic', 'Denmark',
  'Estonia', 'Finland', 'France', 'Germany', 'Greece', 'Hungary', 'Iceland',
  'Ireland', 'Italy', 'Latvia', 'Lithuania', 'Luxembourg', 'Netherlands',
  'Norway', 'Poland', 'Portugal', 'Romania', 'Serbia', 'Slovakia', 'Slovenia',
  'Spain', 'Sweden', 'Switzerland', 'United Kingdom', 'Ukraine',
] as const;

// Major European cities with coords for travel estimation
export const CITY_COORDS: Record<string, { lat: number; lng: number; country: string }> = {
  'amsterdam': { lat: 52.3676, lng: 4.9041, country: 'Netherlands' },
  'rotterdam': { lat: 51.9244, lng: 4.4777, country: 'Netherlands' },
  'eindhoven': { lat: 51.4416, lng: 5.4697, country: 'Netherlands' },
  'utrecht': { lat: 52.0907, lng: 5.1214, country: 'Netherlands' },
  'the hague': { lat: 52.0705, lng: 4.3007, country: 'Netherlands' },
  'london': { lat: 51.5074, lng: -0.1278, country: 'United Kingdom' },
  'paris': { lat: 48.8566, lng: 2.3522, country: 'France' },
  'berlin': { lat: 52.5200, lng: 13.4050, country: 'Germany' },
  'munich': { lat: 48.1351, lng: 11.5820, country: 'Germany' },
  'hamburg': { lat: 53.5511, lng: 9.9937, country: 'Germany' },
  'cologne': { lat: 50.9375, lng: 6.9603, country: 'Germany' },
  'frankfurt': { lat: 50.1109, lng: 8.6821, country: 'Germany' },
  'düsseldorf': { lat: 51.2277, lng: 6.7735, country: 'Germany' },
  'brussels': { lat: 50.8503, lng: 4.3517, country: 'Belgium' },
  'antwerp': { lat: 51.2194, lng: 4.4025, country: 'Belgium' },
  'vienna': { lat: 48.2082, lng: 16.3738, country: 'Austria' },
  'zurich': { lat: 47.3769, lng: 8.5417, country: 'Switzerland' },
  'geneva': { lat: 46.2044, lng: 6.1432, country: 'Switzerland' },
  'copenhagen': { lat: 55.6761, lng: 12.5683, country: 'Denmark' },
  'stockholm': { lat: 59.3293, lng: 18.0686, country: 'Sweden' },
  'oslo': { lat: 59.9139, lng: 10.7522, country: 'Norway' },
  'helsinki': { lat: 60.1699, lng: 24.9384, country: 'Finland' },
  'dublin': { lat: 53.3498, lng: -6.2603, country: 'Ireland' },
  'lisbon': { lat: 38.7223, lng: -9.1393, country: 'Portugal' },
  'porto': { lat: 41.1579, lng: -8.6291, country: 'Portugal' },
  'madrid': { lat: 40.4168, lng: -3.7038, country: 'Spain' },
  'barcelona': { lat: 41.3851, lng: 2.1734, country: 'Spain' },
  'rome': { lat: 41.9028, lng: 12.4964, country: 'Italy' },
  'milan': { lat: 45.4642, lng: 9.1900, country: 'Italy' },
  'prague': { lat: 50.0755, lng: 14.4378, country: 'Czech Republic' },
  'warsaw': { lat: 52.2297, lng: 21.0122, country: 'Poland' },
  'krakow': { lat: 50.0647, lng: 19.9450, country: 'Poland' },
  'budapest': { lat: 47.4979, lng: 19.0402, country: 'Hungary' },
  'bucharest': { lat: 44.4268, lng: 26.1025, country: 'Romania' },
  'sofia': { lat: 42.6977, lng: 23.3219, country: 'Bulgaria' },
  'athens': { lat: 37.9838, lng: 23.7275, country: 'Greece' },
  'belgrade': { lat: 44.7866, lng: 20.4489, country: 'Serbia' },
  'zagreb': { lat: 45.8150, lng: 15.9819, country: 'Croatia' },
  'bratislava': { lat: 48.1486, lng: 17.1077, country: 'Slovakia' },
  'tallinn': { lat: 59.4370, lng: 24.7536, country: 'Estonia' },
  'riga': { lat: 56.9496, lng: 24.1052, country: 'Latvia' },
  'vilnius': { lat: 54.6872, lng: 25.2797, country: 'Lithuania' },
  'luxembourg': { lat: 49.6116, lng: 6.1319, country: 'Luxembourg' },
  'reykjavik': { lat: 64.1466, lng: -21.9426, country: 'Iceland' },
  'kyiv': { lat: 50.4501, lng: 30.5234, country: 'Ukraine' },
  'ljubljana': { lat: 46.0569, lng: 14.5058, country: 'Slovenia' },
  'cannes': { lat: 43.5528, lng: 7.0174, country: 'France' },
};

export function lookupCity(cityName: string): { lat: number; lng: number; country: string } | null {
  const key = cityName.toLowerCase().trim();
  return CITY_COORDS[key] ?? null;
}

export const PROJECT_CATEGORIES = [
  { value: 'security', label: 'Security', color: 'text-red-400' },
  { value: 'hardware', label: 'Hardware', color: 'text-blue-400' },
  { value: 'science', label: 'Science', color: 'text-green-400' },
  { value: 'ai', label: 'AI', color: 'text-purple-400' },
  { value: 'music', label: 'Music', color: 'text-yellow-400' },
  { value: 'software', label: 'Software', color: 'text-cyan-400' },
] as const;
