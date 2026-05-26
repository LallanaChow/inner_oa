import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { User } from '../../user/user.entity';
import { ApprovalNode } from './approval-node.entity';

export enum ApprovalType {
  REIMBURSEMENT = 'reimbursement',   // 报销
  PURCHASE = 'purchase',             // 采购申请
  CONTRACT = 'contract',             // 合同审批
  DRAWING = 'drawing',               // 图纸审核
}

export enum ApprovalStatus {
  PENDING = 'pending',               // 审批中
  APPROVED = 'approved',             // 已通过
  REJECTED = 'rejected',             // 已驳回
}

@Entity('approvals')
export class Approval {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: ApprovalType })
  type: ApprovalType;

  @Column({ type: 'varchar', length: 200 })
  title: string;

  @Column({ type: 'text', nullable: true })
  content: string;

  @Column({ type: 'jsonb', nullable: true })
  form_data: Record<string, any> | null;

  @Column({ type: 'int' })
  submitter_id: number;

  @ManyToOne(() => User, (u) => u.submitted_approvals)
  @JoinColumn({ name: 'submitter_id' })
  submitter: User;

  @Column({ type: 'enum', enum: ApprovalStatus, default: ApprovalStatus.PENDING })
  status: ApprovalStatus;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToMany(() => ApprovalNode, (an) => an.approval, { cascade: true })
  nodes: ApprovalNode[];
}
