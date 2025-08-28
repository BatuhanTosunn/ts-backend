import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './modules/user/user.module';
import { CompanyModule } from './modules/company/company.module';
import { AuthModule } from './modules/auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'batuhan',
      password: 'Batuhan00tosun!',
      database: 'user_management',
      synchronize: true,
      autoLoadEntities: true,
    }),
    UserModule,
    CompanyModule,
    AuthModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule{}