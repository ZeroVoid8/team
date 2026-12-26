import { ExtractKeys } from './CommonTypes';

//Authenticatons responses
export const HttpRequestState = {
  error: 'error',
  success: 'success',
  validationError: 'validationError',
} as const;

export interface IHttpRequestState {
  statusType: ExtractKeys<typeof HttpRequestState>;
  error?: { message: string };
  success?: { message?: string };
  validationError?: { message: string | [] };
}
