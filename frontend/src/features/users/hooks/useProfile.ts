import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '../../../lib/api-client';
import { useAuthContext } from '../../../context/auth.context';
import { getApiErrorMessage } from '../../../lib/error-messages';
import type { UpdateUserSchema } from '../../../lib/schemas/update-user.schema';

interface UserProfile {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly phone: string;
  readonly updatedAt: string;
}

export function useProfile() {
  const { user } = useAuthContext();
  const [profile, setProfile] = useState<UserProfile | null>(user);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.get<UserProfile>('/users/me');
      setProfile(response.data);
    } catch (err) {
      setError(getApiErrorMessage(err, 'No pudimos cargar tu perfil. Por favor, recarga la página e intenta de nuevo.'));
    } finally {
      setLoading(false);
    }
  }, []);

  const updateProfile = useCallback(
    async (data: UpdateUserSchema) => {
      setLoading(true);
      setError(null);
      try {
        const response = await apiClient.patch<UserProfile>('/users/me', data);
        setProfile(response.data);
        return response.data;
      } catch (err) {
        setError(getApiErrorMessage(err, 'No pudimos guardar los cambios. Por favor, inténtalo de nuevo en unos minutos.'));
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    if (user) {
      fetchProfile();
    }
  }, [user, fetchProfile]);

  return { profile, loading, error, fetchProfile, updateProfile };
}
