import { SigninDto } from "./ISignIn";

export type SignupReqDto = { body: SigninDto };

// Controller
export interface ResetPasswordDto extends SigninDto {
  newPassword: string;
}

// Service
export interface ResetPasswordReqDto {
  body: ResetPasswordDto;
}
