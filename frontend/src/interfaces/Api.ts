import { API_ENDPOINTS } from '@/api/endpoints';

export type RequestMethods = 'GET' | 'DELETE' | 'POST' | 'PUT';

//API
export type RequestPaths = {
  admin: 'allAdms' | 'remove' | 'banned';
  user: 'signin' | 'signup' | 'renewalToken' | 'logout' | 'reset_password';
  team: 'allTeams' | 'create' | 'disband' | 'exchange';
  server: 'allServers' | 'create' | 'remove';
  player:
    | 'allPlayers'
    | 'allAttendance'
    | 'create'
    | 'remove'
    | 'createCharacter'
    | 'removeCharacter'
    | 'createAssist'
    | 'cancelAssist';
};

export type PathValues<
  K extends keyof RequestPaths,
  V extends RequestPaths[K]
> = {
  [P in V]: {
    path: `${K}/${P}`;
    method: RequestMethods;
  };
};
// Endpoints
export type Endpoints = {
  [K in keyof RequestPaths]: PathValues<K, RequestPaths[K]>;
};

export type TPathApi = keyof typeof API_ENDPOINTS;

export type TEndpointNames<K extends TPathApi> =
  keyof (typeof API_ENDPOINTS)[K];

export type TEndpointValues<
  K extends TPathApi,
  V extends TEndpointNames<K>
> = (typeof API_ENDPOINTS)[K][V];
