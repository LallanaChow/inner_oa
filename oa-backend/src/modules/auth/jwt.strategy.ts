import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

export interface JwtPayload {
  sub: string;      // user id
  account: string;
  role: string;
  departmentId: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('jwt.secret') || 'oa-jwt-secret-dev-only',
    });
  }

  async validate(payload: JwtPayload) {
    return {
      id: payload.sub,
      account: payload.account,
      role: payload.role,
      departmentId: payload.departmentId,
    };
  }
}
