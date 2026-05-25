import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import databaseConfig from './config/database.config';
import jwtConfig from './config/jwt.config';
import { AuthModule } from './modules/auth/auth.module';
import {
  UserModule,
  DepartmentModule,
  ApprovalModule,
  ProjectModule,
  AnnouncementModule,
  FileModule,
  ChatModule,
  NotificationModule,
  AuditModule,
} from './modules';

@Module({
  imports: [
    // 全局配置
    ConfigModule.forRoot({
      isGlobal: true,
      load: [databaseConfig, jwtConfig],
      envFilePath: ['.env.development', '.env'],
    }),

    // 数据库（TypeORM）
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => configService.get('database')!,
      inject: [ConfigService],
    }),

    // 业务模块
    AuthModule,
    UserModule,
    DepartmentModule,
    ApprovalModule,
    ProjectModule,
    AnnouncementModule,
    FileModule,
    ChatModule,
    NotificationModule,
    AuditModule,
  ],
})
export class AppModule {}
