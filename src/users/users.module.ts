import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { User } from './user.entity';
import { AdminUserController } from './controllers/admin-user.controller';
import { ClientUserController } from './controllers/client-user.controller';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [
    UsersController,
    AdminUserController,
    ClientUserController
  ],
  providers: [UsersService],
})
export class UsersModule {}