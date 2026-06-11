import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { updateUserSchema, type UpdateUserSchema } from '../../lib/schemas/update-user.schema';
import { useProfile } from './hooks/useProfile';
import { useAuth } from '../auth/hooks/useAuth';
import { getApiErrorMessage } from '../../lib/error-messages';

export default function ProfilePage() {
  const { profile, loading, error, updateProfile } = useProfile();
  const { signOut } = useAuth();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<UpdateUserSchema>({
    resolver: zodResolver(updateUserSchema),
  });

  useEffect(() => {
    if (profile) {
      reset({ name: profile.name, phone: profile.phone, email: profile.email });
    }
  }, [profile, reset]);

  const onSubmit = async (data: UpdateUserSchema) => {
    try {
      await updateProfile(data);
    } catch (err) {
      setError('root', {
        message: getApiErrorMessage(err, 'No pudimos guardar los cambios. Por favor, inténtalo de nuevo.'),
      });
    }
  };

  if (loading && !profile) {
    return <p>Cargando tu perfil...</p>;
  }

  const inputStyle = (hasError: boolean) => ({
    width: '100%',
    padding: 8,
    borderColor: hasError ? '#dc3545' : undefined,
  } as React.CSSProperties);

  const errorStyle: React.CSSProperties = {
    color: '#dc3545',
    fontSize: 14,
    display: 'block',
    marginTop: 4,
  };

  return (
    <div style={{ maxWidth: 400, margin: '40px auto', padding: 24, border: '1px solid #ccc', borderRadius: 8 }}>
      <h2>Perfil de Usuario</h2>

      {profile && (
        <div style={{ marginBottom: 16 }}>
          <p><strong>Última actualización:</strong> {new Date(profile.updatedAt).toLocaleString()}</p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div style={{ marginBottom: 12 }}>
          <label htmlFor="profile-name">Nombre completo</label>
          <input
            id="profile-name"
            autoComplete="name"
            aria-invalid={errors.name ? 'true' : 'false'}
            aria-describedby={errors.name ? 'profile-name-error' : undefined}
            {...register('name')}
            style={inputStyle(!!errors.name)}
          />
          {errors.name && (
            <span id="profile-name-error" role="alert" style={errorStyle}>
              {errors.name.message}
            </span>
          )}
        </div>

        <div style={{ marginBottom: 12 }}>
          <label htmlFor="profile-phone">Teléfono</label>
          <input
            id="profile-phone"
            autoComplete="tel"
            aria-invalid={errors.phone ? 'true' : 'false'}
            aria-describedby={errors.phone ? 'profile-phone-error' : undefined}
            {...register('phone')}
            style={inputStyle(!!errors.phone)}
          />
          {errors.phone && (
            <span id="profile-phone-error" role="alert" style={errorStyle}>
              {errors.phone.message}
            </span>
          )}
        </div>

        <div style={{ marginBottom: 12 }}>
          <label htmlFor="profile-email">Correo electrónico</label>
          <input
            id="profile-email"
            type="email"
            autoComplete="email"
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? 'profile-email-error' : undefined}
            {...register('email')}
            style={inputStyle(!!errors.email)}
          />
          {errors.email && (
            <span id="profile-email-error" role="alert" style={errorStyle}>
              {errors.email.message}
            </span>
          )}
        </div>

        {error && (
          <p role="alert" style={{ color: '#dc3545', backgroundColor: '#f8d7da', padding: 12, borderRadius: 4, marginBottom: 12 }}>
            {error}
          </p>
        )}
        {errors.root && (
          <p role="alert" style={{ color: '#dc3545', backgroundColor: '#f8d7da', padding: 12, borderRadius: 4, marginBottom: 12 }}>
            {errors.root.message}
          </p>
        )}

        <button type="submit" disabled={isSubmitting} style={{ width: '100%', padding: 10 }}>
          {isSubmitting ? 'Guardando cambios...' : 'Guardar cambios'}
        </button>
      </form>

      <button
        onClick={signOut}
        style={{ width: '100%', padding: 10, marginTop: 12, backgroundColor: '#dc3545', color: '#fff', border: 'none', borderRadius: 4 }}
      >
        Cerrar sesión
      </button>
    </div>
  );
}
