import { ReservationStatus } from './ReservationStatus';

export interface Reservation {
  id: string;
  camperId: string;
  hostId: string;
  unitId: string;
  unitName: string;
  campsiteId: string;
  campsiteName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  nightlyPrice: number;
  totalPrice: number;
  status: ReservationStatus;
  /** Payment deadline while the reservation is pending. */
  expiresAt?: string;
  createdAt: string;
}
