import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ChatRoom } from './chat-room.entity';
import { User } from '../user/user.entity';

export enum RoomMemberRole {
  OWNER = 'owner',
  MEMBER = 'member',
}

@Entity('chat_room_members')
export class ChatRoomMember {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  room_id: number;

  @ManyToOne(() => ChatRoom, (r) => r.members)
  @JoinColumn({ name: 'room_id' })
  room: ChatRoom;

  @Column({ type: 'int' })
  user_id: number;

  @ManyToOne(() => User, (u) => u.chat_room_memberships)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ type: 'enum', enum: RoomMemberRole, default: RoomMemberRole.MEMBER })
  role: RoomMemberRole;

  @CreateDateColumn()
  joined_at: Date;
}
