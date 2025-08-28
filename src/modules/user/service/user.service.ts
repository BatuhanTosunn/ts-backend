
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entity/user.entity';
import { CreateUserDto } from '../dto/user.dto';

@Injectable()
export class UserService {

  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }

  create(createUserDto: CreateUserDto): Promise<User> {
    // Convert role string to Role enum if necessary
    const { role, ...rest } = createUserDto;
    // Assuming you have a Role enum imported, e.g. import { Role } from '../entity/role.enum';
    const user = this.usersRepository.create({
      ...rest,
      role: role as any, // Replace 'as any' with 'as Role' if you have the Role enum imported
    });
    return this.usersRepository.save(user);
  }

  async findById(id: number): Promise<User | null> {
    console.log(await this.usersRepository.find());
    if (!id) {
      return null;
    }
    return this.usersRepository.findOne( {where: { id }, select: ["id","username", "role"]} );
  }

  async findByUsername(username: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { username } });
  }

  async remove(id: number): Promise<void> {
    const result = await this.usersRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
  }

  async updateUserById(id: number, user: CreateUserDto): Promise<User | null> {
    // Convert role string to Role enum if necessary
    const { role, ...rest } = user;
    // Assuming you have a Role enum imported, e.g. import { Role } from '../entity/role.enum';
    const updateUser = {
      ...rest,
      role: role as any, // Replace 'as any' with 'as Role' if you have the Role enum imported
    };
    const result = await this.usersRepository.update(id, updateUser);
    if (!result.affected || result.affected == 0) throw new NotFoundException('User ID is not existing. Please provide a valid ID.');
    return this.findById(id);
  }
}