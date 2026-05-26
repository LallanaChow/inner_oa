import { DataSource } from 'typeorm';
import { User } from '../modules/user/user.entity';
import { Department } from '../modules/department/department.entity';
import { Approval } from '../modules/approval/entities/approval.entity';
import { ApprovalNode } from '../modules/approval/entities/approval-node.entity';
import { Project } from '../modules/project/entities/project.entity';
import { ProjectMember } from '../modules/project/entities/project-member.entity';
import { Task } from '../modules/project/entities/task.entity';
import { Announcement } from '../modules/announcement/announcement.entity';
import { AnnouncementRead } from '../modules/announcement/announcement-read.entity';
import { ChatRoom } from '../modules/chat/chat-room.entity';
import { ChatRoomMember } from '../modules/chat/chat-room-member.entity';
import { ChatMessage } from '../modules/chat/chat-message.entity';
import { Notification } from '../modules/notification/notification.entity';
import { FileRecord } from '../modules/file/file.entity';
import { FileFolder } from '../modules/file/file-folder.entity';
import { FileFolderPermission } from '../modules/file/file-folder-permission.entity';
import { RefreshToken } from '../modules/auth/refresh-token.entity';

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'rogger780504',
  database: process.env.DB_NAME || 'oa',
  entities: [
    User,
    Department,
    Approval,
    ApprovalNode,
    Project,
    ProjectMember,
    Task,
    Announcement,
    AnnouncementRead,
    ChatRoom,
    ChatRoomMember,
    ChatMessage,
    Notification,
    FileRecord,
    FileFolder,
    FileFolderPermission,
    RefreshToken,
  ],
  migrations: [__dirname + '/migrations/*{.ts,.js}'],
  synchronize: false,
  logging: process.env.NODE_ENV === 'development',
});
