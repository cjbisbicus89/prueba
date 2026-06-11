import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiClient } from '../../../lib/api-client';
import { useAuthContext } from '../../../context/auth.context';
import type { RegisterSchema } from '../../../lib/schemas/register.schema';
import type { LoginSchema } from '../../../lib/schemas/login.schema';

interface AuthResponse {
  readonly accessToken: string;
  readonly user: {
    readonly id: string;
    readonly username: string;
    readonly name: string;
    readonly email: string;
    readonly phone: string;
    readonly updatedAt: string;
  };
}

export function useAuth() {
  const navigate = useNavigate();
  const { login, logout } = useAuthContext();

  const register = useCallback(
    async (data: RegisterSchema) => {
      const { confirmPassword: _, ...payload } = data;
      const response = await apiClient.post<AuthResponse>('/auth/register', payload);
      login(response.data.accessToken, response.data.user);
      navigate('/profile');
    },
    [login, navigate],
  );

  const signIn = useCallback(
    async (data: LoginSchema) => {
      const response = await apiClient.post<AuthResponse>('/auth/login', data);
      login(response.data.accessToken, response.data.user);
      navigate('/profile');
    },
    [login, navigate],
  );

  const signOut = useCallback(async () => {
    try {
      await apiClient.post('/auth/logout');
    } catch {
      // Ignoramos errores de logout para cerrar sesión de todos modos
    } finally {
      logout();
      navigate('/login');
    }
  }, [logout, navigate]);

  return { register, signIn, signOut };
}
