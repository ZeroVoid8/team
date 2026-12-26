// Authentication Roles
// export const Roles = {
//   ADMINISTRADOR: 'ADMINISTRADOR',
//   MODERADOR: 'ADMINISTRADOR',
//   USUARIO: 'USUARIO',
// } as const;

// export type rolePermissions = (typeof Roles)[keyof typeof Roles];

// export type UniqueRoles = {
//   readonly [K in rolePermissions]: rolePermissions[];
// };

// Authentication route protection
export const ProtectedRoles = {
  ADMINISTRADOR: '/dashboard',
  MODERADOR: '/dashboard',
  USUARIO: '/user',
} as const;
// export type ProtectedRoutes =
//   (typeof ProtectedRoles)[keyof typeof ProtectedRoles];

// export type RoleGuard = {
//   readonly [K in rolePermissions]: ProtectedRoutes;
// };

// export type RoleGuard = Readonly<{
//   ADMINISTRADOR: 'ADMINISTRADOR' | 'USUARIO' | 'MODERADOR';
//   USUARIO: 'USUARIO' | 'USUARIO' | 'USUARIO';
//   MODERADOR: 'MODERADOR' | 'MODERADOR' | 'USUARIO';
// }>;
