import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router-dom';
import { loginSchema, type LoginSchema } from '../../lib/schemas/login.schema';
import { useAuth } from './hooks/useAuth';
import { getApiErrorMessage } from '../../lib/error-messages';

export default function LoginPage() {
  const { signIn } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginSchema) => {
    try {
      await signIn(data);
    } catch (err) {
      setError('root', {
        message: getApiErrorMessage(err, 'No pudimos iniciar tu sesión. Verifica tu usuario y contraseña e intenta de nuevo.'),
      });
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '40px auto', padding: 24, border: '1px solid #ccc', borderRadius: 8 }}>
      <h2>Iniciar sesión</h2>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div style={{ marginBottom: 12 }}>
          <label htmlFor="login-username">Usuario</label>
          <input
            id="login-username"
            autoComplete="username"
            aria-invalid={errors.username ? 'true' : 'false'}
            aria-describedby={errors.username ? 'login-username-error' : undefined}
            {...register('username')}
            style={{ width: '100%', padding: 8, borderColor: errors.username ? '#dc3545' : undefined }}
          />
          {errors.username && (
            <span id="login-username-error" role="alert" style={{ color: '#dc3545', fontSize: 14, display: 'block', marginTop: 4 }}>
              {errors.username.message}
            </span>
          )}
        </div>

        <div style={{ marginBottom: 12 }}>
          <label htmlFor="login-password">Contraseña</label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            aria-invalid={errors.password ? 'true' : 'false'}
            aria-describedby={errors.password ? 'login-password-error' : undefined}
            {...register('password')}
            style={{ width: '100%', padding: 8, borderColor: errors.password ? '#dc3545' : undefined }}
          />
          {errors.password && (
            <span id="login-password-error" role="alert" style={{ color: '#dc3545', fontSize: 14, display: 'block', marginTop: 4 }}>
              {errors.password.message}
            </span>
          )}
        </div>

        {errors.root && (
          <p role="alert" style={{ color: '#dc3545', backgroundColor: '#f8d7da', padding: 12, borderRadius: 4, marginBottom: 12 }}>
            {errors.root.message}
          </p>
        )}

        <button type="submit" disabled={isSubmitting} style={{ width: '100%', padding: 10 }}>
          {isSubmitting ? 'Ingresando...' : 'Ingresar'}
        </button>
      </form>
      <p style={{ marginTop: 12 }}>
        ¿No tienes una cuenta? <Link to="/register">Crear una cuenta</Link>
      </p>
    </div>
  );
}
