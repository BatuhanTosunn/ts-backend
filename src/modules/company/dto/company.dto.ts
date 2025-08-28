export class CreateCompanyDto {
  id: number;
  name: string;
  address: string;
  phone: string;
  email: string;
  createdAt?: Date;
  updatedAt?: Date | null;
  deletedAt?: Date | null;
  isActive: boolean;
}