import { Controller, Get, UseInterceptors, Req } from '@nestjs/common';
import { UserFilterInterceptor } from '../../interceptors/user-filter.interceptor';
import { UsersService } from '../users.service';

@UseInterceptors(UserFilterInterceptor)
@Controller('client/users')
export class ClientUserController {
  constructor(private userService: UsersService) {}

  @Get()
  async findAll(@Req() request: any) {
    // Simuler un client (en production, ce serait via un Guard/JWT)
    request.user = { role: 'client' };
    return this.userService.findAll();
  }
}