import { ConflictException, UnauthorizedException, NotFoundException } from '@nestjs/common';

export class UserAlreadyExistsException extends ConflictException {
  constructor() {
    super('Este correo electrónico ya está registrado. Si olvidaste tu contraseña, intenta iniciar sesión.');
  }
}

export class InvalidCredentialsException extends UnauthorizedException {
  constructor() {
    super('Correo o contraseña incorrectos. Verifica tus datos e intenta de nuevo.');
  }
}

export class UserNotFoundException extends NotFoundException {
  constructor() {
    super('No encontramos tu perfil. Por favor, inicia sesión nuevamente.');
  }
}
