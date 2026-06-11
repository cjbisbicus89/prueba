import { Controller, Get, Patch, Body, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import type { Request } from 'express';
import { UsersService } from './users.service';
import { AuditService } from '../audit/audit.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { getAuthUser } from '../common/auth-user';

@ApiTags('Users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly auditService: AuditService,
  ) {}

  @Get('me')
  async profile(@Req() req: Request) {
    const user = getAuthUser(req.user);
    return this.usersService.findById(user.userId);
  }

  @Patch('me')
  async update(@Req() req: Request, @Body() dto: UpdateUserDto) {
    const user = getAuthUser(req.user);
    const result = await this.usersService.update(user.userId, dto);
    await this.auditService.log('edit', user.userId);
    return result;
  }
}
