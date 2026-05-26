import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { User } from '../../user/user.entity';
import { ProjectMember } from './project-member.entity';
import { Task } from './task.entity';

export enum ProjectStatus {
  ACTIVE = '进行中',
  ARCHIVED = '已归档',
}

@Entity('projects')
export class Project {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 200 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'int' })
  creator_id: number;

  @ManyToOne(() => User, (u) => u.created_projects)
  @JoinColumn({ name: 'creator_id' })
  creator: User;

  @Column({ type: 'varchar', length: 20, default: ProjectStatus.ACTIVE })
  status: ProjectStatus;

  @CreateDateColumn()
  created_at: Date;

  @OneToMany(() => ProjectMember, (pm) => pm.project, { cascade: true })
  members: ProjectMember[];

  @OneToMany(() => Task, (t) => t.project, { cascade: true })
  tasks: Task[];
}
