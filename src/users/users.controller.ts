/* eslint-disable prettier/prettier */
import { Body, Controller, Get, Param, Post, Headers, Query, Put, Delete } from '@nestjs/common';
import { CreateUserDto } from './DTO/create-user.dto';

@Controller('users')
export class UsersController {
  private users = [
    { id: 1, username: 'Mohamed', email: 'mohamed@esprit.tn', status: 'active' },
    { id: 2, username: 'Sarra', email: 'sarra@esprit.tn', status: 'inactive' },
    { id: 3, username: 'Ali', email: 'ali@esprit.tn', status: 'inactive' },
    { id: 4, username: 'Eya', email: 'eya@esprit.tn', status: 'active' },
  ];

  @Get()
  getAllUsers(@Query('status') status: string) {
    if (status) {
      return this.users.filter((user) => user.status === status);
    }
    return this.users;
  }

  @Get('/:id')
  getUserById(@Param('id') id: number) {
    return this.users.find((user) => user.id === Number(id));
  }

  @Get('/active/:status')
  getUsersByStatus(@Param('status') status: string) {
    return this.users.filter((user) => user.status === status);
  }

  @Post()
  createUser(
    @Body() createUserDto: CreateUserDto,
    @Headers('authorization') authorization: string,
  ) {
    const newId = this.generateUniqueId();

    const newUser = {
      id: newId,
      username: createUserDto.username,
      email: createUserDto.email,
      status: 'active',
    };

    this.users.push(newUser);

    return {
      user: newUser,
      authHeader: authorization,
      message: 'User created successfully',
    };
  }

  @Put('/:id')
  updateUser(@Param('id') id: number, @Body() createUserDto: CreateUserDto) {
    const userIndex = this.users.findIndex((user) => user.id === Number(id));
    
    if (userIndex === -1) {
      return { message: 'User not found' };
    }

    this.users[userIndex] = {
      ...this.users[userIndex],
      username: createUserDto.username,
      email: createUserDto.email,
    };

    return {
      user: this.users[userIndex],
      message: 'User updated successfully',
    };
  }

  @Delete('/:id')
  deleteUser(@Param('id') id: number) {
    const userIndex = this.users.findIndex((user) => user.id === Number(id));
    
    if (userIndex === -1) {
      return { message: 'User not found' };
    }

    const deletedUser = this.users.splice(userIndex, 1)[0];

    return {
      user: deletedUser,
      message: 'User deleted successfully',
    };
  }

  private generateUniqueId(): number {
    const maxId = Math.max(...this.users.map((user) => user.id));
    return maxId + 1;
  }
}