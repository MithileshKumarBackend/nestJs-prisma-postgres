import { IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProjectDto {
  @ApiProperty({ example: 'E-commerce Website' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'Build a complete e-commerce platform', required: false })
  @IsOptional()
  @IsString()
  description?: string;
}