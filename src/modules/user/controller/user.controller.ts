import { Body, ConflictException, Controller, Delete, Get, Header, HttpCode, HttpStatus, NotFoundException, Param, ParseIntPipe, Post, Put, Query, Req, Res, SetMetadata, UseGuards} from '@nestjs/common';
import { UserService } from '../service/user.service';
import { User } from '../interface/user.interface';
import { CreateUserDto } from '../dto/user.dto';
import { Public } from 'src/common/decorator/authenticationPublic.decorator';
import { JwtAuthGuard } from 'src/modules/auth/guards/jwt-auth.guard';
import { Roles } from 'src/modules/auth/decorator/role.decorator';
import { Role } from 'src/common/enum/role.enum';
import { RolesGuard } from 'src/modules/auth/guards/roles.guard';

@Controller('users')
export class UserController {
  
  constructor(private UserService: UserService) {}


  @Get('list')
  @HttpCode(HttpStatus.OK)
  @Header('Cache-Control', 'no-store')
  async findAll(@Query('role') role: string): Promise<User[]> {
    const users = await this.UserService.findAll();
    return users.map(user => ({
      id: user.id,
      username: user.username,
      password: user.password,
      age: user.age,
      gender: user.gender,
      role: user.role,
    }));
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Req() req) {
    return this.UserService.findById(req.user.id)
  }

  
  @Post('create')
  @HttpCode(HttpStatus.CREATED)
  @Public()
  async create(@Body() createUserDTO: CreateUserDto) { 
    if(await this.UserService.findByUsername(createUserDTO.username)) {
      throw new ConflictException('Username already exists. Please choose a different username.');
    }
    return this.UserService.create(createUserDTO);
  }

  @Get(':id')
  async findById(@Param('id', ParseIntPipe) id: number) {
    const user = await this.UserService.findById(id);
    if (!user) throw new NotFoundException(`User ${id} not found`);
    return user;
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() createUserDTO: CreateUserDto): Promise<User | null> {
    return this.UserService.updateUserById(Number(id), createUserDTO);
  }

  @Roles(Role.ADMIN)
  @UseGuards(RolesGuard)
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  deleteUserById(@Param('id') id: string) {
    return  this.UserService.remove(Number(id));
 }
}