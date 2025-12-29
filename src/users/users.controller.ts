import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(private userService: UsersService) {}

  // POST /users/create
  @Post('/create')
  createUser(@Body() body: CreateUserDto) {
    const { email, password } = body;
    return this.userService.create(email, password);
  }

  // PUT /users/activate
  @Put('activate')
  activate(@Body() activateUserDto: { email: string; password: string }) {
    return this.userService.activateAccount(
      activateUserDto.email,
      activateUserDto.password,
    );
  }

  // GET /users/find/:id
  @Get('/find/:id')
  findUserById(@Param('id') id: string) {
    return this.userService.findOneById(id as any);
  }

  // GET /users/email/:email
  @Get('email/:email')
  findOneByEmail(@Param('email') email: string) {
    return this.userService.findOneByEmail(email);
  }

  // GET /users/active
  @Get('active')
  findActive() {
    return this.userService.findActive();
  }

  // GET /users (tous les users)
  @Get()
  findAll() {
    return this.userService.findAll();
  }

  // PUT /users/:id
  @Put(':id')
  updateUser(@Param('id') id: string, @Body() body: UpdateUserDto) {
    return this.userService.update(id as any, body);
  }

  // DELETE /users/:id
  @Delete(':id')
  removeUser(@Param('id') id: string) {
    return this.userService.remove(id as any);
  }
}