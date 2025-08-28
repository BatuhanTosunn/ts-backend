import { Module } from "@nestjs/common";
import { CompanyController } from "./controller/company.controller";
import { CompanyService } from "./service/company.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Company } from "./entity/company.entity";

@Module({
  imports: [TypeOrmModule.forFeature([Company])],
  controllers: [CompanyController],
  providers: [CompanyService],
})
export class CompanyModule {}