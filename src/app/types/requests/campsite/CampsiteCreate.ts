import { Amenity } from '../../responses/data/campsite/Amenity';
import { Region } from '../../responses/data/campsite/Region';

export interface CampsiteCreate {
  name: string;
  description?: string;
  region: Region;
  city: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  amenities: Amenity[];
}
