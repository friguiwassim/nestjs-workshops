import { Body, Controller, Delete, Get, Param, Patch, Query } from '@nestjs/common';
import { ObjectId } from 'typeorm';

@Controller('users')
export class UsersController {
  private users = [
    { id: 1, username: 'Smail', email: 'chemlali@esprit.tn', status: 'active' },
    { id: 2, username: 'Sarra', email: 'sarra@esprit.tn', status: 'inactive' },
    { id: 3, username: 'Ali', email: 'ali@esprit.tn', status: 'inactive' },
    { id: 4, username: 'Eya', email: 'eya@esprit.tn', status: 'active' },
  ];
  UserService: any;

  @Get()
  getAllUsers(@Query('status') status: string) {
    if (status) {
      return this.users.filter((user) => user.status === status);
    } else {
      return this.users;
    }
  }
  @Get('/:id')
  getUserById(@Param('id') id: number) {
    return this.users.find((user) => user.id === Number(id));
  }


@Delete('supprimer/:id')
supprimer (@Param('id')id :ObjectId){
   this.UserService.supprimer(id)
  return {message:'supprimer avec succes'}
}

  @Patch('/edit/:id')
  updateuser (@Param('id')id:ObjectId, @Body()attrs:UpdateUserDto){
    return this.UserService.update(id, attrs)
  }
}
