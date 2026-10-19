import { UserEssentials } from '../user/UserEssentials';

export interface Conversation {
  id: string;
  reservationId: string;
  camper: UserEssentials;
  host: UserEssentials;
  lastMessageAt?: string;
  createdAt: string;
}
