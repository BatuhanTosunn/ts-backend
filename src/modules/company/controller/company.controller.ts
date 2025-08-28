import { Body, Controller, Delete, Get, Post, Put} from "@nestjs/common";
import { CompanyService } from "../service/company.service";
import { CreateCompanyDto } from "../dto/company.dto";
import { Param, ParseIntPipe, NotFoundException } from "@nestjs/common";

@Controller('companies')
export class CompanyController {
  constructor(private companyService: CompanyService) {}

  @Get('list')
  async findAll() {
    return this.companyService.findAll();
  }

  @Get(':id')
  async findById(
    @Param('id', ParseIntPipe)
     id: number,
    ) {
    const company = await this.companyService.findById(id);
    if (!company) throw new NotFoundException(`Company ${id} not found`);
    return company;
  }
 
  @Post('create')
  async createCompany(@Body() createCompanyDto: CreateCompanyDto) {
    const newCompany = await this.companyService.create(createCompanyDto);
    newCompany.isActive = true;
    if (!newCompany) throw new NotFoundException('Company creation failed');
    return newCompany;
  }

  @Put(':id')
  async updateCompany(
    @Param('id', ParseIntPipe) id: number,
    @Body() createCompanyDto: CreateCompanyDto,
  ) {
    const updatedCompany = await this.companyService.updateCompanyById(id, createCompanyDto);
    if (!updatedCompany) throw new NotFoundException(`Company ${id} not found`);
    return updatedCompany;
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    const company = await this.companyService.findById(id);
    if (!company) throw new NotFoundException(`Company ${id} not found`);
    await this.companyService.remove(id);
    return { message: `Company ${id} deleted successfully` };
  }
}