import { genSaltSync, hashSync, compareSync } from "bcrypt";

/** Decrypt a password. */
export const encryptPassword = (password: string): string =>
  hashSync(password.toString(), genSaltSync(10));

/** Compares a password to an encrypted hash to check if they match. */
export const comparePassword = (password: string, hash: string): boolean =>
  compareSync(password, hash);
