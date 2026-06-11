import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router-dom';
import { registerSchema, type RegisterSchema } from '../../lib/schemas/register.schema';
import { useAuth } from './hooks/useAuth';
import { getApiErrorMessage } from '../../lib/error-messages';

export default function RegisterPage() {
  const { register: registerUser } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterSchema) => {
    try {
      await registerUser(data);
    } catch (err) {
      setError('root', {
        message: getApiErrorMessage(err, 'Hubo un problema al crear tu cuenta. Por favor, revisa tus datos e intenta de nuevo.'),
      });
    }
  };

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
      <h2>Crear cuenta</h2>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div style={{ marginBottom: 12 }}>
          <label htmlFor="register-username">Usuario</label>
          <input
            id="register-username"
            autoComplete="username"
            aria-invalid={errors.username ? 'true' : 'false'}
            aria-describedby={errors.username ? 'register-username-error' : undefined}
            {...register('username')}
            style={inputStyle(!!errors.username)}
          />
          {errors.username && (
            <span id="register-username-error" role="alert" style={errorStyle}>
              {errors.username.message}
            </span>
          )}
        </div>

        <div style={{ marginBottom: 12 }}>
          <label htmlFor="register-name">Nombre completo</label>
          <input
            id="register-name"
            autoComplete="name"
            aria-invalid={errors.name ? 'true' : 'false'}
            aria-describedby={errors.name ? 'register-name-error' : undefined}
            {...register('name')}
            style={inputStyle(!!errors.name)}
          />
          {errors.name && (
            <span id="register-name-error" role="alert" style={errorStyle}>
              {errors.name.message}
            </span>
          )}
        </div>

        <div style={{ marginBottom: 12 }}>
          <label htmlFor="register-phone">Teléfono</label>
          <input
            id="register-phone"
            autoComplete="tel"
            aria-invalid={errors.phone ? 'true' : 'false'}
            aria-describedby={errors.phone ? 'register-phone-error' : undefined}
            {...register('phone')}
            style={inputStyle(!!errors.phone)}
          />
          {errors.phone && (
            <span id="register-phone-error" role="alert" style={errorStyle}>
              {errors.phone.message}
            </span>
          )}
        </div>

        <div style={{ marginBottom: 12 }}>
          <label htmlFor="register-email">Correo electrónico</label>
          <input
            id="register-email"
            type="email"
            autoComplete="email"
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? 'register-email-error' : undefined}
            {...register('email')}
            style={inputStyle(!!errors.email)}
          />
          {errors.email && (
            <span id="register-email-error" role="alert" style={errorStyle}>
              {errors.email.message}
            </span>
          )}
        </div>

        <div style={{ marginBottom: 12 }}>
          <label htmlFor="register-password">Contraseña</label>
          <input
            id="register-password"
            type="password"
            autoComplete="new-password"
            aria-invalid={errors.password ? 'true' : 'false'}
            aria-describedby={errors.password ? 'register-password-error' : undefined}
            {...register('password')}
            style={inputStyle(!!errors.password)}
          />
          {errors.password && (
            <span id="register-password-error" role="alert" style={errorStyle}>
              {errors.password.message}
            </span>
          )}
        </div>

        <div style={{ marginBottom: 12 }}>
          <label htmlFor="register-confirm-password">Confirmar contraseña</label>
          <input
            id="register-confirm-password"
            type="password"
            autoComplete="new-password"
            aria-invalid={errors.confirmPassword ? 'true' : 'false'}
            aria-describedby={errors.confirmPassword ? 'register-confirm-password-error' : undefined}
            {...register('confirmPassword')}
            style={inputStyle(!!errors.confirmPassword)}
          />
          {errors.confirmPassword && (
            <span id="register-confirm-password-error" role="alert" style={errorStyle}>
              {errors.confirmPassword.message}
            </span>
          )}
        </div>

        {errors.root && (
          <p role="alert" style={{ color: '#dc3545', backgroundColor: '#f8d7da', padding: 12, borderRadius: 4, marginBottom: 12 }}>
            {errors.root.message}
          </p>
        )}

        <button type="submit" disabled={isSubmitting} style={{ width: '100%', padding: 10 }}>
          {isSubmitting ? 'Creando tu cuenta...' : 'Crear cuenta'}
        </button>
      </form>
      <p style={{ marginTop: 12 }}>
        ¿Ya tienes una cuenta? <Link to="/login">Inicia sesión</Link>
      </p>
    </div>
  );
}
