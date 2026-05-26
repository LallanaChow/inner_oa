import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Department } from '../department/department.entity';
import { Approval } from '../approval/entities/approval.entity';
import { ApprovalNode } from '../approval/entities/approval-node.entity';
import { Project } from '../project/entities/project.entity';
import { ProjectMember } from '../project/entities/project-member.entity';
import { Task } from '../project/entities/task.entity';
import { Announcement } from '../announcement/announcement.entity';
import { AnnouncementRead } from '../announcement/announcement-read.entity';
import { ChatRoom } from '../chat/chat-room.entity';
import { ChatRoomMember } from '../chat/chat-room-member.entity';
import { ChatMessage } from '../chat/chat-message.entity';
import { Notification } from '../notification/notification.entity';
import { FileRecord } from '../file/file.entity';
import { FileFolder } from '../file/file-folder.entity';
import { RefreshToken } from '../auth/refresh-token.entity';

export enum UserRole {
  ADMIN = 'admin',
  BOSS = 'boss',
  DEPT_HEAD = 'dept_head',
  EMPLOYEE = 'employee',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 50 })
  name: string;

  @Column({ type: 'varchar', length: 50, unique: true })
  account: string;

  @Column({ type: 'varchar', length: 255, select: false })
  password_hash: string;

  @Column({ type: 'enum', enum: UserRole, default: UserRole.EMPLOYEE })
  role: UserRole;

  @Column({ type: 'boolean', default: true })
  must_change_password: boolean;

  @Column({ type: 'int', nullable: true })
  department_id: number | null;

  @ManyToOne(() => Department, { nullable: true })
  @JoinColumn({ name: 'department_id' })
  department: Department | null;

  @CreateDateColumn()
  created_at: Date;

  // ---- 关联 ----
  @OneToMany(() => Approval, (a) => a.submitter)
  submitted_approvals: Approval[];

  @OneToMany(() => ApprovalNode, (an) => an.approver)
  approval_nodes: ApprovalNode[];

  @OneToMany(() => Project, (p) => p.creator)
  created_projects: Project[];

  @OneToMany(() => ProjectMember, (pm) => pm.user)
  project_memberships: ProjectMember[];

  @OneToMany(() => Task, (t) => t.assignee)
  assigned_tasks: Task[];

  @OneToMany(() => Announcement, (a) => a.publisher)
  announcements: Announcement[];

  @OneToMany(() => AnnouncementRead, (ar) => ar.user)
  announcement_reads: AnnouncementRead[];

  @OneToMany(() => ChatRoom, (cr) => cr.creator)
  created_chat_rooms: ChatRoom[];

  @OneToMany(() => ChatRoomMember, (cm) => cm.user)
  chat_room_memberships: ChatRoomMember[];

  @OneToMany(() => ChatMessage, (cm) => cm.sender)
  chat_messages: ChatMessage[];

  @OneToMany(() => Notification, (n) => n.user)
  notifications: Notification[];

  @OneToMany(() => FileRecord, (f) => f.uploader)
  uploaded_files: FileRecord[];

  @OneToMany(() => FileFolder, (ff) => ff.created_by_user)
  created_folders: FileFolder[];

  @OneToMany(() => RefreshToken, (rt) => rt.user)
  refresh_tokens: RefreshToken[];
}
