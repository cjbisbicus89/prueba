import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserNotFoundException } from '../common/errors/domain-exceptions';

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);

  constructor(private readonly prisma: PrismaService) {}

  async findById(userId: string) {
    this.logger.log(`Buscando perfil para usuario ID: ${userId}`);
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        phone: true,
        email: true,
        updatedAt: true,
      },
    });

    if (!user) {
      this.logger.warn(`Usuario con ID ${userId} no encontrado en base de datos`);
      throw new UserNotFoundException();
    }

    return user;
  }

  async update(userId: string, dto: UpdateUserDto) {
    this.logger.log(`Actualizando perfil para usuario ID: ${userId}`);
    const user = await this.prisma.user.update({
      where: { id: userId },
      data: {
        ...(dto.name !== undefined && { name: dto.name }),
        ...(dto.phone !== undefined && { phone: dto.phone }),
        ...(dto.email !== undefined && { email: dto.email }),
      },
      select: {
        id: true,
        name: true,
        phone: true,
        email: true,
        updatedAt: true,
      },
    });

    this.logger.log(`Perfil actualizado para usuario ID: ${userId}`);
    return user;
  }
}
