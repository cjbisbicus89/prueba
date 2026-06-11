export const MIN_USERNAME_LENGTH = 3;
export const MAX_USERNAME_LENGTH = 50;
export const MAX_NAME_LENGTH = 100;
export const MAX_PHONE_LENGTH = 20;
export const MAX_EMAIL_LENGTH = 255;
export const MIN_PASSWORD_LENGTH = 8;

export const PHONE_REGEX = /^\d+$/;
export const PHONE_REGEX_MESSAGE =
  'El teléfono solo puede contener números. No incluyas espacios ni guiones.';

export const PASSWORD_COMPLEXITY_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/;
export const PASSWORD_COMPLEXITY_MESSAGE =
  'Tu contraseña debe incluir al menos una mayúscula, una minúscula, un número y un carácter especial.';
