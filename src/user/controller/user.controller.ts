import { Body, Controller, Delete, Get, Header, HttpCode, HttpStatus, Param, Post, Put, Query, Res } from '@nestjs/common';
import { UserService } from '../service/user.service';
import { User } from '../interface/user.interface';
import { CreateUserDto } from '../dto/user.DTO';

@Controller('users')
export class UserController {
  
  constructor(private UserService: UserService) {}


  @Get('list')
  @HttpCode(HttpStatus.OK)
  @Header('Cache-Control', 'no-store')
  async findAll(@Query('age') age: number, @Query('gender') gender: string): Promise<User[]> {
    const users = await this.UserService.findAll();
    return users.map(user => ({
      id: user.id,
      name: user.name,
      age: user.age,
      gender: user.gender,
      // add other properties required by the User interface here
    }));
  }

  @Post('create')
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createUserDTO: CreateUserDto) { 
    return this.UserService.create(createUserDTO);
  }

  @Get(':id')
  findById(@Param('id') id: string): string {
    return "This action returns a user which id is #${params.id}";
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() createUserDTO: CreateUserDto): string {
    return "This action updates a user which id is #${params.id}";
 }

 @Delete(':id')
 deleteUserById(@Param('id') id: string) {
 return  this.UserService.remove(Number(id));
 }
}