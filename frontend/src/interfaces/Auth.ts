import { ExtractKeys } from './CommonTypes';
import { ProtectedRoles } from './Roles';

export type IAccount = {
  email: string;
  name: string;
  country: string;
  phone: string;
  status: boolean;
  server: string;
}

export interface IUserAccount extends IAccount {
  id: string;
  password:string
  update_on: string;
  create_at: string;
  role_permissions: string;
  token: string;
  user_role: ExtractKeys<typeof ProtectedRoles>;
}

export const Countries = [
  { label: 'Argentina', value: 'Argentina' },
  { label: 'Bolivia', value: 'Bolivia' },
  { label: 'Brazil', value: 'Brazil' },
  { label: 'Chile', value: 'Chile' },
  { label: 'Colombia', value: 'Colombia' },
  { label: 'Ecuador', value: 'Ecuador' },
  { label: 'Paraguay', value: 'Paraguay' },
  { label: 'Peru', value: 'Peru' },
  { label: 'Uruguay', value: 'Uruguay' },
  { label: 'Venezuela', value: 'Venezuela' },
  { label: 'Mexico', value: 'Mexico' },
  { label: 'Panama', value: 'Panama' },
];

export type IPasswordMeter = {
  risky: 'risky';
  guessable: 'guessable';
  weak: 'weak';
  safe: 'safe';
  secure: 'secure';
};