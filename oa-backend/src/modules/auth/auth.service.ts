import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { LoginDto, ChangePasswordDto, RefreshTokenDto } from './dto/auth.dto';
import { JwtPayload } from './jwt.strategy';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  // TODO: 实现完整认证逻辑（连接 UserService + bcrypt）
  async login(dto: LoginDto) {
    // 暂返回 Mock 数据
    const payload: JwtPayload = {
      sub: 'mock-user-id',
      account: dto.account,
      role: 'employee',
      departmentId: 'mock-dept-id',
    };

    const accessToken = this.jwtService.sign(payload);
    const refreshToken = this.jwtService.sign(
      { sub: payload.sub, type: 'refresh' },
      { expiresIn: '7d' },
    );

    return {
      accessToken,
      refreshToken,
      user: {
        id: payload.sub,
        name: 'Mock用户',
        account: dto.account,
        departmentId: payload.departmentId,
        role: payload.role,
        mustChangePassword: false,
      },
    };
  }

  async refreshToken(dto: RefreshTokenDto) {
    try {
      const payload = this.jwtService.verify(dto.refreshToken);
      if (payload.type !== 'refresh') {
        throw new UnauthorizedException('Invalid refresh token');
      }
      const newAccessToken = this.jwtService.sign({
        sub: payload.sub,
        account: 'mock',
        role: 'employee',
        departmentId: 'mock-dept-id',
      });
      return { accessToken: newAccessToken };
    } catch {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }
  }

  async logout(userId: string) {
    // TODO: 撤销 Refresh Token（从 refresh_tokens 表删除）
    return { message: 'Logged out' };
  }

  async changePassword(userId: string, dto: ChangePasswordDto) {
    // TODO: 实现密码修改
    return { message: 'Password changed' };
  }

  async getCurrentUser(userId: string) {
    // TODO: 从数据库查询当前用户
    return {
      id: userId,
      name: 'Mock用户',
      account: 'mock',
      departmentId: 'mock-dept-id',
      role: 'employee',
      mustChangePassword: false,
    };
  }
}
