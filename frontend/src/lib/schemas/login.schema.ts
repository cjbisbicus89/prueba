import { z } from 'zod';
import {
  MIN_USERNAME_LENGTH,
  MAX_USERNAME_LENGTH,
} from '../constants';

export const loginSchema = z.object({
  username: z
    .string({ required_error: 'Por favor, ingresa tu nombre de usuario.' })
    .min(MIN_USERNAME_LENGTH, `El usuario es muy corto. Usa al menos ${MIN_USERNAME_LENGTH} caracteres.`)
    .max(MAX_USERNAME_LENGTH, `El usuario es muy largo. Usa máximo ${MAX_USERNAME_LENGTH} caracteres.`),
  password: z
    .string({ required_error: 'Por favor, ingresa tu contraseña.' })
    .min(1, 'Por favor, ingresa tu contraseña.'),
}).strict();

export type LoginSchema = z.infer<typeof loginSchema>;
