import { Type } from 'class-transformer';
import {
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
} from 'class-validator';

export class CreateApplicantDto {
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  phone: string;

  @IsString()
  @IsNotEmpty()
  nationalId: string;

  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  loanAmount: number;

  @IsString()
  @IsNotEmpty()
  loanPurpose: string;
}