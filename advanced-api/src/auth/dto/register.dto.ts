import { IsEmail, IsNotEmpty, IsOptional, IsEnum } from 'class-validator';
import { UserRole } from '@prisma/client';

export class RegisterDto {
  @IsEmail()
  email: string;

  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  password: string;

  @IsOptional()  // ✅ optional rakho
  @IsEnum(UserRole) // ✅ Prisma enum ka use karo
  role?: UserRole;
}
