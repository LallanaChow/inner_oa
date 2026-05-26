import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Unique,
} from 'typeorm';
import { Announcement } from './announcement.entity';
import { User } from '../user/user.entity';

@Entity('announcement_reads')
@Unique(['announcement_id', 'user_id'])
export class AnnouncementRead {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  announcement_id: number;

  @ManyToOne(() => Announcement, (a) => a.reads)
  @JoinColumn({ name: 'announcement_id' })
  announcement: Announcement;

  @Column({ type: 'int' })
  user_id: number;

  @ManyToOne(() => User, (u) => u.announcement_reads)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @CreateDateColumn()
  read_at: Date;
}
