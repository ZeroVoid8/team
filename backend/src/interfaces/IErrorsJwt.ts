/** Jwt error mapping*/
export const errorsJWT: Readonly<Record<string, string>> = {
  "No auth token": "Token requerido",
  "invalid token": "Token inválido.",
  "jwt malformed": "Token malformado.",
  "jwt signature is required": "Firma de token requerida.",
  "invalid signature": "Firma de token inválida.",
  TokenExpiredError: "Token expirado",
};
