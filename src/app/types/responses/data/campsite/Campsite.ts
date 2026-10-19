import { Unit } from '../unit/Unit';
import { Amenity } from './Amenity';
import { CampsiteStatus } from './CampsiteStatus';
import { Region } from './Region';

export interface Campsite {
  id: string;
  hostId: string;
  name: string;
  description?: string;
  region: Region;
  city: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  status: CampsiteStatus;
  amenities: Amenity[];
  priceFrom?: number;
  units: Unit[];
  createdAt: string;
}
