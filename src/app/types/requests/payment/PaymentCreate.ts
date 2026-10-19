import { PaymentMethod } from '../../responses/data/payment/PaymentMethod';

export interface PaymentCreate {
  reservationId: string;
  method: PaymentMethod;
  /** Token from the provider's checkout form. Card details never reach the backend. */
  paymentToken: string;
}
