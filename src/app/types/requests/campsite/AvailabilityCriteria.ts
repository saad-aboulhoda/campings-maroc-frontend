export interface AvailabilityCriteria {
  /** ISO date, yyyy-MM-dd */
  checkIn: string;
  /** ISO date, yyyy-MM-dd */
  checkOut: string;
  guests?: number;
}
