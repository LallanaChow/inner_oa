import { registerAs } from '@nestjs/config';

export default registerAs('jwt', () => ({
  secret: process.env.JWT_SECRET || 'oa-jwt-secret-dev-only',
  accessExpiresIn: process.env.JWT_ACCESS_EXPIRES || '8h',
  refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES || '7d',
}));
