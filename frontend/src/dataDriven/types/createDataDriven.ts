import { type TQComps } from "./QComponents";

export type TCreateDataDriven<TSchema extends Record<string, any>> = {
  [P in keyof TSchema]: TQComps;
};
