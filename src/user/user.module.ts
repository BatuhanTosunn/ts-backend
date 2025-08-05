import { Module } from '@nestjs/common';
import { UserController } from './controller/User.controller';
import { UserService } from './service/user.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entity/user.entity';
import { UserSubscriber } from './user.subscriber';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'user_management',
      entities: [User],
      synchronize: true,
      autoLoadEntities: true, 
    })
  ],
  controllers: [UserController],
  providers: [UserService, UserSubscriber],
})
export class UserModule {}