import { Controller, Get, UseInterceptors, Req } from '@nestjs/common';
import { UserFilterInterceptor } from '../../interceptors/user-filter.interceptor';
import { UsersService } from '../users.service';

@UseInterceptors(UserFilterInterceptor)
@Controller('admin/users')
export class AdminUserController {
  constructor(private userService: UsersService) {}

  @Get()
  async findAll(@Req() request: any) {
    // Simuler un admin (en production, ce serait via un Guard/JWT)
    request.user = { role: 'admin' };
    return this.userService.findAll();
  }
}