import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// ========== Entity imports ==========
import { User } from './user/user.entity';
import { Department } from './department/department.entity';
import { Approval } from './approval/entities/approval.entity';
import { ApprovalNode } from './approval/entities/approval-node.entity';
import { Project } from './project/entities/project.entity';
import { ProjectMember } from './project/entities/project-member.entity';
import { Task } from './project/entities/task.entity';
import { Announcement } from './announcement/announcement.entity';
import { AnnouncementRead } from './announcement/announcement-read.entity';
import { ChatRoom } from './chat/chat-room.entity';
import { ChatRoomMember } from './chat/chat-room-member.entity';
import { ChatMessage } from './chat/chat-message.entity';
import { Notification } from './notification/notification.entity';
import { FileRecord } from './file/file.entity';
import { FileFolder } from './file/file-folder.entity';
import { FileFolderPermission } from './file/file-folder-permission.entity';
import { RefreshToken } from './auth/refresh-token.entity';

// ========== 业务模块 ==========

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  exports: [TypeOrmModule],
})
export class UserModule {}

@Module({
  imports: [TypeOrmModule.forFeature([Department])],
  exports: [TypeOrmModule],
})
export class DepartmentModule {}

@Module({
  imports: [TypeOrmModule.forFeature([Approval, ApprovalNode])],
  exports: [TypeOrmModule],
})
export class ApprovalModule {}

@Module({
  imports: [TypeOrmModule.forFeature([Project, ProjectMember, Task])],
  exports: [TypeOrmModule],
})
export class ProjectModule {}

@Module({
  imports: [TypeOrmModule.forFeature([Announcement, AnnouncementRead])],
  exports: [TypeOrmModule],
})
export class AnnouncementModule {}

@Module({
  imports: [TypeOrmModule.forFeature([FileRecord, FileFolder, FileFolderPermission])],
  exports: [TypeOrmModule],
})
export class FileModule {}

@Module({
  imports: [TypeOrmModule.forFeature([ChatRoom, ChatRoomMember, ChatMessage])],
  exports: [TypeOrmModule],
})
export class ChatModule {}

@Module({
  imports: [TypeOrmModule.forFeature([Notification])],
  exports: [TypeOrmModule],
})
export class NotificationModule {}

@Module({
  imports: [TypeOrmModule.forFeature([RefreshToken])],
  exports: [TypeOrmModule],
})
export class AuditModule {}
