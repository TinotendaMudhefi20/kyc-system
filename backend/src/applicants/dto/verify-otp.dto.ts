// Import validation decorators.
import { IsNotEmpty, IsString, Length } from 'class-validator';

// DTO for verifying OTP.
export class VerifyOtpDto {
  // OTP must be exactly 6 characters.
  @IsString()
  @IsNotEmpty()
  @Length(6, 6)
  otp: string;
}