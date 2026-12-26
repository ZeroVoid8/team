/** Roles allowed in the application */
export const Roles = {
  ADMINISTRADOR: "ADMINISTRADOR",
  MODERADOR: "MODERADOR",
  USUARIO: "USUARIO",
} as const;

export type AllowedRoles = (typeof Roles)[keyof typeof Roles];
export type Roles = Readonly<Record<AllowedRoles, string>>;

export const allowedRoles: Roles = {
  ADMINISTRADOR: '["ADMINISTRADOR", "USUARIO"]',
  MODERADOR: '["ADMINISTRADOR", "USUARIO"]',
  USUARIO: '["USUARIO", "USUARIO"]',
};
