import { z } from 'zod';
import {
  MIN_USERNAME_LENGTH,
  MAX_USERNAME_LENGTH,
  MAX_NAME_LENGTH,
  MAX_PHONE_LENGTH,
  MAX_EMAIL_LENGTH,
  MIN_PASSWORD_LENGTH,
  PHONE_REGEX,
  PHONE_REGEX_MESSAGE,
  PASSWORD_COMPLEXITY_REGEX,
  PASSWORD_COMPLEXITY_MESSAGE,
} from '../constants';

export const registerSchema = z.object({
  username: z
    .string({ required_error: 'Por favor, ingresa un nombre de usuario.' })
    .min(MIN_USERNAME_LENGTH, `El usuario es muy corto. Usa al menos ${MIN_USERNAME_LENGTH} caracteres.`)
    .max(MAX_USERNAME_LENGTH, `El usuario es muy largo. Usa máximo ${MAX_USERNAME_LENGTH} caracteres.`),
  name: z
    .string({ required_error: 'Por favor, ingresa tu nombre completo.' })
    .min(1, 'Por favor, ingresa tu nombre completo.')
    .max(MAX_NAME_LENGTH, `El nombre es muy largo. Usa máximo ${MAX_NAME_LENGTH} caracteres.`)
    .transform((v) => v.trim()),
  phone: z
    .string({ required_error: 'Por favor, ingresa tu número de teléfono.' })
    .min(1, 'Por favor, ingresa tu número de teléfono.')
    .max(MAX_PHONE_LENGTH, `El teléfono es muy largo. Usa máximo ${MAX_PHONE_LENGTH} caracteres.`)
    .regex(PHONE_REGEX, PHONE_REGEX_MESSAGE),
  email: z
    .string({ required_error: 'Por favor, ingresa tu correo electrónico.' })
    .min(1, 'Por favor, ingresa tu correo electrónico.')
    .email('El correo electrónico no tiene un formato válido. Ejemplo: usuario@correo.com')
    .max(MAX_EMAIL_LENGTH, `El correo electrónico es muy largo. Usa máximo ${MAX_EMAIL_LENGTH} caracteres.`),
  password: z
    .string({ required_error: 'Por favor, crea una contraseña.' })
    .min(MIN_PASSWORD_LENGTH, `Tu contraseña es muy corta. Usa al menos ${MIN_PASSWORD_LENGTH} caracteres para mayor seguridad.`)
    .regex(PASSWORD_COMPLEXITY_REGEX, PASSWORD_COMPLEXITY_MESSAGE),
  confirmPassword: z
    .string({ required_error: 'Por favor, confirma tu contraseña.' })
    .min(1, 'Por favor, confirma tu contraseña.'),
}).strict().refine((data) => data.password === data.confirmPassword, {
  message: 'Las contraseñas no coinciden. Por favor, verifícalas.',
  path: ['confirmPassword'],
});

export type RegisterSchema = z.infer<typeof registerSchema>;
