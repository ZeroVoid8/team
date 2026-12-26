/** Jwt-cookie error mapping */
export const errorsCookie: Readonly<Record<string, string>> = {
  "invalid token": "Cookie inválido.",
  "jwt malformed": "Cookie malformado.",
  "jwt signature is required": "Firma de cookie requerida.",
  "invalid signature": "Firma de cookie inválida.",
  TokenExpiredError: "Cookie expirada",
};
