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
import { FileRecord } from './file.entity';

@Entity('file_folders')
export class FileFolder {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'int', nullable: true })
  parent_id: number | null;

  @ManyToOne(() => FileFolder, { nullable: true })
  @JoinColumn({ name: 'parent_id' })
  parent: FileFolder | null;

  @Column({ type: 'int' })
  created_by: number;

  @ManyToOne(() => User, (u) => u.created_folders)
  @JoinColumn({ name: 'created_by' })
  created_by_user: User;

  @CreateDateColumn()
  created_at: Date;

  @OneToMany(() => FileRecord, (f) => f.folder)
  files: FileRecord[];

  @OneToMany(() => FileFolder, (ff) => ff.parent)
  children: FileFolder[];
}
