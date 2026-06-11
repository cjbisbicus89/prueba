import { Transform } from 'class-transformer';
import { IsOptional, IsString, IsEmail, MaxLength, Matches } from 'class-validator';
import {
  MAX_NAME_LENGTH,
  MAX_PHONE_LENGTH,
  MAX_EMAIL_LENGTH,
  PHONE_REGEX,
  PHONE_REGEX_MESSAGE,
} from '../../common/constants/validation.constants';

export class UpdateUserDto {
  @IsOptional()
  @IsString({ message: 'El nombre solo puede contener letras y espacios.' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @MaxLength(MAX_NAME_LENGTH, { message: `El nombre es muy largo. Usa máximo ${MAX_NAME_LENGTH} caracteres.` })
  name?: string;

  @IsOptional()
  @IsString({ message: 'El teléfono solo puede contener números y caracteres válidos.' })
  @Matches(PHONE_REGEX, { message: PHONE_REGEX_MESSAGE })
  @MaxLength(MAX_PHONE_LENGTH, { message: `El teléfono es muy largo. Usa máximo ${MAX_PHONE_LENGTH} caracteres.` })
  phone?: string;

  @IsOptional()
  @IsEmail({}, { message: 'El correo electrónico no tiene un formato válido. Ejemplo: usuario@correo.com' })
  @MaxLength(MAX_EMAIL_LENGTH, { message: `El correo electrónico es muy largo. Usa máximo ${MAX_EMAIL_LENGTH} caracteres.` })
  email?: string;
}
