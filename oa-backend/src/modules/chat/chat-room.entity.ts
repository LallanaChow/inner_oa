import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { User } from '../user/user.entity';
import { ChatRoomMember } from './chat-room-member.entity';
import { ChatMessage } from './chat-message.entity';

export enum ChatRoomType {
  BUSINESS = 'business',
  CUSTOM = 'custom',
}

export enum ChatSourceType {
  APPROVAL = 'approval',
  PROJECT = 'project',
}

export enum ChatRoomStatus {
  ACTIVE = 'active',
  ARCHIVED = 'archived',
}

@Entity('chat_rooms')
export class ChatRoom {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 200 })
  name: string;

  @Column({ type: 'enum', enum: ChatRoomType })
  type: ChatRoomType;

  @Column({ type: 'enum', enum: ChatSourceType, nullable: true })
  source_type: ChatSourceType | null;

  @Column({ type: 'int', nullable: true })
  source_id: number | null;

  @Column({ type: 'int', nullable: true })
  creator_id: number | null;

  @ManyToOne(() => User, (u) => u.created_chat_rooms, { nullable: true })
  @JoinColumn({ name: 'creator_id' })
  creator: User | null;

  @Column({ type: 'enum', enum: ChatRoomStatus, default: ChatRoomStatus.ACTIVE })
  status: ChatRoomStatus;

  @CreateDateColumn()
  created_at: Date;

  @OneToMany(() => ChatRoomMember, (cm) => cm.room, { cascade: true })
  members: ChatRoomMember[];

  @OneToMany(() => ChatMessage, (cm) => cm.room)
  messages: ChatMessage[];
}
