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

export enum TaskPriority {
  HIGH = '高',
  MEDIUM = '中',
  LOW = '低',
}

export enum TaskStatus {
  TODO = '待处理',
  IN_PROGRESS = '进行中',
  DONE = '已完成',
}

@Entity('tasks')
export class Task {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  project_id: number;

  @ManyToOne(() => Project, (p) => p.tasks)
  @JoinColumn({ name: 'project_id' })
  project: Project;

  @Column({ type: 'varchar', length: 200 })
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'int', nullable: true })
  assignee_id: number | null;

  @ManyToOne(() => User, (u) => u.assigned_tasks, { nullable: true })
  @JoinColumn({ name: 'assignee_id' })
  assignee: User | null;

  @Column({ type: 'varchar', length: 10, default: TaskPriority.MEDIUM })
  priority: TaskPriority;

  @Column({ type: 'varchar', length: 20, default: TaskStatus.TODO })
  status: TaskStatus;

  @Column({ type: 'date', nullable: true })
  due_date: string | null;

  @Column({ type: 'int', nullable: true })
  parent_task_id: number | null;

  @ManyToOne(() => Task, { nullable: true })
  @JoinColumn({ name: 'parent_task_id' })
  parent_task: Task | null;

  @CreateDateColumn()
  created_at: Date;
}
