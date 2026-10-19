import { UnitType } from './UnitType';

export interface Unit {
  id: string;
  campsiteId: string;
  name: string;
  type: UnitType;
  capacity: number;
  nightlyPrice: number;
  active: boolean;
  /** Only set by the availability endpoint. */
  available?: boolean;
}
