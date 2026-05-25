import { Controller, Post, Get, Body, UseGuards, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto, ChangePasswordDto, RefreshTokenDto } from './dto/auth.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@Controller('api/v1/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() dto: LoginDto) {
    return { code: 'OK', message: 'success', data: await this.authService.login(dto) };
  }

  @Post('refresh')
  async refresh(@Body() dto: RefreshTokenDto) {
    return { code: 'OK', message: 'success', data: await this.authService.refreshToken(dto) };
  }

  @Post('logout')
  @UseGuards(JwtAuthGuard)
  async logout(@CurrentUser('id') userId: string) {
    return { code: 'OK', message: 'success', data: await this.authService.logout(userId) };
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  async getCurrentUser(@CurrentUser('id') userId: string) {
    return { code: 'OK', message: 'success', data: await this.authService.getCurrentUser(userId) };
  }

  @Post('change-password')
  @UseGuards(JwtAuthGuard)
  async changePassword(@CurrentUser('id') userId: string, @Body() dto: ChangePasswordDto) {
    return { code: 'OK', message: 'success', data: await this.authService.changePassword(userId, dto) };
  }
}
