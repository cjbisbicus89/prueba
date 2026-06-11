import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsString, MinLength, MaxLength, Matches } from 'class-validator';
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
} from '../../common/constants/validation.constants';

export class RegisterDto {
  @IsNotEmpty({ message: 'Por favor, ingresa un nombre de usuario.' })
  @IsString({ message: 'El usuario solo puede contener caracteres de texto.' })
  @MinLength(MIN_USERNAME_LENGTH, { message: `El usuario es muy corto. Usa al menos ${MIN_USERNAME_LENGTH} caracteres.` })
  @MaxLength(MAX_USERNAME_LENGTH, { message: `El usuario es muy largo. Usa máximo ${MAX_USERNAME_LENGTH} caracteres.` })
  username!: string;

  @IsNotEmpty({ message: 'Por favor, ingresa tu nombre completo.' })
  @IsString({ message: 'El nombre solo puede contener letras y espacios.' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @MaxLength(MAX_NAME_LENGTH, { message: `El nombre es muy largo. Usa máximo ${MAX_NAME_LENGTH} caracteres.` })
  name!: string;

  @IsNotEmpty({ message: 'Por favor, ingresa tu número de teléfono.' })
  @IsString({ message: 'El teléfono solo puede contener números y caracteres válidos.' })
  @Matches(PHONE_REGEX, { message: PHONE_REGEX_MESSAGE })
  @MaxLength(MAX_PHONE_LENGTH, { message: `El teléfono es muy largo. Usa máximo ${MAX_PHONE_LENGTH} caracteres.` })
  phone!: string;

  @IsNotEmpty({ message: 'Por favor, ingresa tu correo electrónico.' })
  @IsEmail({}, { message: 'El correo electrónico no tiene un formato válido. Ejemplo: usuario@correo.com' })
  @MaxLength(MAX_EMAIL_LENGTH, { message: `El correo electrónico es muy largo. Usa máximo ${MAX_EMAIL_LENGTH} caracteres.` })
  email!: string;

  @IsNotEmpty({ message: 'Por favor, crea una contraseña.' })
  @IsString({ message: 'La contraseña debe contener solo caracteres de texto.' })
  @MinLength(MIN_PASSWORD_LENGTH, { message: `Tu contraseña es muy corta. Usa al menos ${MIN_PASSWORD_LENGTH} caracteres para mayor seguridad.` })
  @Matches(PASSWORD_COMPLEXITY_REGEX, { message: PASSWORD_COMPLEXITY_MESSAGE })
  password!: string;
}
