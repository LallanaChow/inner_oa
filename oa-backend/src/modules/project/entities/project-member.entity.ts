import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Project } from './project.entity';
import { User } from '../../user/user.entity';

export enum MemberRole {
  OWNER = 'owner',
  MEMBER = 'member',
}

@Entity('project_members')
export class ProjectMember {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  project_id: number;

  @ManyToOne(() => Project, (p) => p.members)
  @JoinColumn({ name: 'project_id' })
  project: Project;

  @Column({ type: 'int' })
  user_id: number;

  @ManyToOne(() => User, (u) => u.project_memberships)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ type: 'enum', enum: MemberRole, default: MemberRole.MEMBER })
  role: MemberRole;

  @CreateDateColumn()
  joined_at: Date;
}
