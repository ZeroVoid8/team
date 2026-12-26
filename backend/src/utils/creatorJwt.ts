import Jwt, { Secret } from "jsonwebtoken";

export interface Token {
  token: string;
  expiresIn: number;
}
type CreateJwt = (id: string | undefined, key: string | Secret) => Token;

/** Create a token using the provided user id and authentication serial.*/
export const createJwt: CreateJwt = (id, key) => {
  const expiresIn = 1000 * 43200;
  return { token: Jwt.sign({ id }, key, { expiresIn }), expiresIn };
};
