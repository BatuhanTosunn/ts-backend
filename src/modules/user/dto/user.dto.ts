export class CreateUserDto {
  username: string;
  password: string;
  age: number;
  gender?: string;
  role: string;
}