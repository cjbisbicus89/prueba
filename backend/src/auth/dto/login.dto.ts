import { IsNotEmpty, IsString, MinLength, MaxLength } from 'class-validator';
import {
  MIN_USERNAME_LENGTH,
  MAX_USERNAME_LENGTH,
} from '../../common/constants/validation.constants';

export class LoginDto {
  @IsNotEmpty({ message: 'Por favor, ingresa tu nombre de usuario.' })
  @IsString({ message: 'El usuario debe contener solo caracteres de texto.' })
  @MinLength(MIN_USERNAME_LENGTH, { message: `El usuario es muy corto. Usa al menos ${MIN_USERNAME_LENGTH} caracteres.` })
  @MaxLength(MAX_USERNAME_LENGTH, { message: `El usuario es muy largo. Usa máximo ${MAX_USERNAME_LENGTH} caracteres.` })
  username!: string;

  @IsNotEmpty({ message: 'Por favor, ingresa tu contraseña.' })
  @IsString({ message: 'La contraseña debe contener solo caracteres de texto.' })
  password!: string;
}
