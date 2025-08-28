import { Entity, Column, PrimaryGeneratedColumn, BaseEntity, BeforeInsert} from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Role } from 'src/common/enum/role.enum';

@Entity()
export class User extends BaseEntity{
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column()
  password: string;

  @Column()
  age: number;

  @Column({ default: '' })
  gender?: string;

  @Column({
    type: 'enum',
    enum: Role,
    default: Role.USER,
  })
  role: Role;

  @BeforeInsert()
  async hashPassword() {
    this.password = await bcrypt.hash(this.password, 10);
  }
}