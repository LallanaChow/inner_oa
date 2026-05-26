import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Approval } from './approval.entity';
import { User } from '../../user/user.entity';

export enum NodeStatus {
  PENDING = '待审批',
  APPROVED = '已通过',
  REJECTED = '已驳回',
  TRANSFERRED = '已转审',
}

@Entity('approval_nodes')
export class ApprovalNode {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  approval_id: number;

  @ManyToOne(() => Approval, (a) => a.nodes)
  @JoinColumn({ name: 'approval_id' })
  approval: Approval;

  @Column({ type: 'int' })
  node_order: number;

  @Column({ type: 'int' })
  approver_id: number;

  @ManyToOne(() => User, (u) => u.approval_nodes)
  @JoinColumn({ name: 'approver_id' })
  approver: User;

  @Column({ type: 'varchar', length: 20, default: NodeStatus.PENDING })
  status: NodeStatus;

  @Column({ type: 'boolean', default: false })
  is_transferred: boolean;

  @Column({ type: 'int', nullable: true })
  original_approver_id: number | null;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'original_approver_id' })
  original_approver: User | null;

  @Column({ type: 'varchar', length: 500, nullable: true })
  transfer_reason: string | null;

  @Column({ type: 'varchar', length: 1000, nullable: true })
  comment: string | null;

  @Column({ type: 'timestamptz', nullable: true })
  operated_at: Date | null;
}
