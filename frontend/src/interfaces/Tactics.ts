import { ExtractKeys } from './CommonTypes';

export const TacticalStates = {
  Attack: 'Attack',
  Defense: 'Defense',
  Seal: 'Seal',
  Auras: 'Auras',
} as const;

export const tactics: ExtractKeys<typeof TacticalStates>[] = [
  ...Object.values(TacticalStates),
];
