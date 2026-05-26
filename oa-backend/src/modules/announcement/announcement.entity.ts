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
import { Department } from '../department/department.entity';
import { AnnouncementRead } from './announcement-read.entity';

export enum AnnouncementScope {
  COMPANY = '全公司',
  DEPARTMENT = '部门',
}

@Entity('announcements')
export class Announcement {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 200 })
  title: string;

  @Column({ type: 'text' })
  content: string;

  @Column({ type: 'int' })
  publisher_id: number;

  @ManyToOne(() => User, (u) => u.announcements)
  @JoinColumn({ name: 'publisher_id' })
  publisher: User;

  @Column({ type: 'varchar', length: 10, default: AnnouncementScope.COMPANY })
  scope: AnnouncementScope;

  @Column({ type: 'int', nullable: true })
  department_id: number | null;

  @ManyToOne(() => Department, { nullable: true })
  @JoinColumn({ name: 'department_id' })
  department: Department | null;

  @Column({ type: 'boolean', default: false })
  is_pinned: boolean;

  @CreateDateColumn()
  created_at: Date;

  @OneToMany(() => AnnouncementRead, (ar) => ar.announcement)
  reads: AnnouncementRead[];
}
