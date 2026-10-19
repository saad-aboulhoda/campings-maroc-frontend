import { PaymentMethod } from './PaymentMethod';
import { PaymentStatus } from './PaymentStatus';

export interface Payment {
  id: string;
  reservationId: string;
  amount: number;
  currency: string;
  method: PaymentMethod;
  status: PaymentStatus;
  failureReason?: string;
  createdAt: string;
}
