import { z } from 'zod';
import {
  MAX_NAME_LENGTH,
  MAX_PHONE_LENGTH,
  MAX_EMAIL_LENGTH,
  PHONE_REGEX,
  PHONE_REGEX_MESSAGE,
} from '../constants';

export const updateUserSchema = z.object({
  name: z
    .string()
    .min(1, 'Por favor, ingresa tu nombre completo.')
    .max(MAX_NAME_LENGTH, `El nombre es muy largo. Usa máximo ${MAX_NAME_LENGTH} caracteres.`)
    .transform((v) => v.trim())
    .optional(),
  phone: z
    .string()
    .min(1, 'Por favor, ingresa tu número de teléfono.')
    .max(MAX_PHONE_LENGTH, `El teléfono es muy largo. Usa máximo ${MAX_PHONE_LENGTH} caracteres.`)
    .regex(PHONE_REGEX, PHONE_REGEX_MESSAGE)
    .optional(),
  email: z
    .string()
    .email('El correo electrónico no tiene un formato válido. Ejemplo: usuario@correo.com')
    .max(MAX_EMAIL_LENGTH, `El correo electrónico es muy largo. Usa máximo ${MAX_EMAIL_LENGTH} caracteres.`)
    .optional(),
}).strict();

export type UpdateUserSchema = z.infer<typeof updateUserSchema>;
