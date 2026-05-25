import { IsString, MinLength, Matches } from 'class-validator';

export class LoginDto {
  @IsString()
  account: string;

  @IsString()
  password: string;
}

export class ChangePasswordDto {
  @IsString()
  oldPassword: string;

  @IsString()
  @MinLength(8, { message: '密码最少8位' })
  @Matches(/^(?=.*[a-zA-Z])(?=.*\d)/, { message: '密码必须包含字母和数字' })
  newPassword: string;
}

export class RefreshTokenDto {
  @IsString()
  refreshToken: string;
}
