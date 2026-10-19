import { UnitType } from '../../responses/data/unit/UnitType';

export interface UnitCreate {
  name: string;
  type: UnitType;
  capacity: number;
  nightlyPrice: number;
}
