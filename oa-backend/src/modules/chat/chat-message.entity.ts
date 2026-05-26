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

export enum MessageType {
  TEXT = 'text',
  IMAGE = 'image',
  FILE = 'file',
}

@Entity('chat_messages')
export class ChatMessage {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  chat_room_id: number;

  @ManyToOne(() => ChatRoom, (r) => r.messages)
  @JoinColumn({ name: 'chat_room_id' })
  room: ChatRoom;

  @Column({ type: 'int' })
  sender_id: number;

  @ManyToOne(() => User, (u) => u.chat_messages)
  @JoinColumn({ name: 'sender_id' })
  sender: User;

  @Column({ type: 'text', nullable: true })
  content: string | null;

  @Column({ type: 'enum', enum: MessageType, default: MessageType.TEXT })
  message_type: MessageType;

  @Column({ type: 'varchar', length: 500, nullable: true })
  file_url: string | null;

  @CreateDateColumn()
  created_at: Date;
}
