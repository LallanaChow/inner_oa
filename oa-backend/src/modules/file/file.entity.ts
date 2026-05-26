import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../user/user.entity';
import { FileFolder } from './file-folder.entity';

@Entity('files')
export class FileRecord {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  filename: string;

  @Column({ type: 'varchar', length: 255 })
  original_name: string;

  @Column({ type: 'bigint' })
  file_size: number;

  @Column({ type: 'varchar', length: 100 })
  mime_type: string;

  @Column({ type: 'varchar', length: 500 })
  file_path: string;

  @Column({ type: 'int', nullable: true })
  folder_id: number | null;

  @ManyToOne(() => FileFolder, { nullable: true })
  @JoinColumn({ name: 'folder_id' })
  folder: FileFolder | null;

  @Column({ type: 'int' })
  uploader_id: number;

  @ManyToOne(() => User, (u) => u.uploaded_files)
  @JoinColumn({ name: 'uploader_id' })
  uploader: User;

  @CreateDateColumn()
  created_at: Date;
}
