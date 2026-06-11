export interface AuthUser {
  userId: string;
}

export function getAuthUser(user: unknown): AuthUser {
  if (
    typeof user === 'object' &&
    user !== null &&
    'userId' in user &&
    typeof (user as Record<string, unknown>).userId === 'string'
  ) {
    return { userId: (user as Record<string, unknown>).userId as string };
  }
  throw new Error('Usuario no autenticado o token inválido.');
}
