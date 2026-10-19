import { AccountType } from './AccountType';

export interface UserCreate {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  accountType: AccountType;
}
