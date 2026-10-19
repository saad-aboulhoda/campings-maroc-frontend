export type Amenity =
  | 'DRINKING_WATER'
  | 'ELECTRICITY'
  | 'HOT_SHOWERS'
  | 'TOILETS'
  | 'WIFI'
  | 'PARKING'
  | 'SWIMMING_POOL'
  | 'RESTAURANT'
  | 'PETS_ALLOWED'
  | 'BEACH_ACCESS';

export const AMENITY_LABELS: Record<Amenity, string> = {
  DRINKING_WATER: 'Drinking water',
  ELECTRICITY: 'Electricity',
  HOT_SHOWERS: 'Hot showers',
  TOILETS: 'Toilets',
  WIFI: 'Wi-Fi',
  PARKING: 'Parking',
  SWIMMING_POOL: 'Swimming pool',
  RESTAURANT: 'Restaurant',
  PETS_ALLOWED: 'Pets allowed',
  BEACH_ACCESS: 'Beach access',
};
