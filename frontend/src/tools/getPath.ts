import { API_ENDPOINTS } from '@/api/endpoints';
import { TPathApi, TEndpointNames, TEndpointValues } from '@/interfaces/Api';

export const getPath = <K extends TPathApi, V extends TEndpointNames<K>>(
  pathName: K,
  pathValue: V
): TEndpointValues<K, V> => API_ENDPOINTS[pathName][pathValue];
