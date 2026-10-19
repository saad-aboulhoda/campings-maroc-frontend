import { Amenity } from '../../responses/data/campsite/Amenity';
import { Region } from '../../responses/data/campsite/Region';
import { UnitType } from '../../responses/data/unit/UnitType';

export interface CampsiteCriteria {
  region?: Region;
  city?: string;
  type?: UnitType;
  guests?: number;
  amenity?: Amenity;
}
