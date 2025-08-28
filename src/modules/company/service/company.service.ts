import { Injectable } from "@nestjs/common";
import { CreateCompanyDto } from "../../company/dto/company.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Company } from "../../company/entity/company.entity";

@Injectable()
export class CompanyService {
  constructor(
    @InjectRepository(Company)
    private companiesRepository: Repository<Company>,
  ) {}

  async findAll(): Promise<Company[]> {
    return this.companiesRepository.find();
  }

  async create(company: CreateCompanyDto): Promise<Company> {
    company.createdAt = new Date();
    company.updatedAt = null;
    company.deletedAt = null;
    company.isActive = true;
    return this.companiesRepository.save(company);
  }

  async findById(id: number): Promise<Company | null> {
    return this.companiesRepository.findOne({ where: { id } });
  }

  async remove(id: number): Promise<void> {
    await this.companiesRepository.delete(id);
  }

  async updateCompanyById(id: number, company: CreateCompanyDto): Promise<Company | null> {
    await this.companiesRepository.update(id, company);
    return this.findById(id);
  }
}