import { Injectable, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { UserAlreadyExistsException, InvalidCredentialsException } from '../common/errors/domain-exceptions';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async register(dto: RegisterDto) {
    this.logger.log(`Intentando registrar usuario con username: ${dto.username}`);
    const existing = await this.prisma.user.findUnique({
      where: { username: dto.username },
    });

    if (existing) {
      this.logger.warn(`Registro fallido: el username ${dto.username} ya existe`);
      throw new UserAlreadyExistsException();
    }

    const saltRounds = Number(this.configService.getOrThrow<string>('BCRYPT_COST'));
    const hashed = await bcrypt.hash(dto.password, saltRounds);

    const user = await this.prisma.user.create({
      data: {
        username: dto.username,
        name: dto.name,
        phone: dto.phone,
        email: dto.email,
        password: hashed,
      },
      select: {
        id: true,
        username: true,
        name: true,
        email: true,
        phone: true,
        updatedAt: true,
      },
    });

    this.logger.log(`Usuario registrado exitosamente con ID: ${user.id}`);
    const token = this.jwtService.sign({ sub: user.id, username: user.username });

    return {
      accessToken: token,
      user,
    };
  }

  async login(dto: LoginDto) {
    this.logger.log(`Intento de login para username: ${dto.username}`);
    const user = await this.prisma.user.findUnique({
      where: { username: dto.username },
    });

    if (!user) {
      this.logger.warn(`Login fallido: username ${dto.username} no encontrado`);
      throw new InvalidCredentialsException();
    }

    const valid = await bcrypt.compare(dto.password, user.password);

    if (!valid) {
      this.logger.warn(`Login fallido: password incorrecto para username ${dto.username}`);
      throw new InvalidCredentialsException();
    }

    this.logger.log(`Login exitoso para usuario ID: ${user.id}`);
    const token = this.jwtService.sign({ sub: user.id, username: user.username });

    return {
      accessToken: token,
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
        email: user.email,
        phone: user.phone,
        updatedAt: user.updatedAt,
      },
    };
  }
}
