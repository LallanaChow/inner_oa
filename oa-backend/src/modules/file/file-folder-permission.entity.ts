import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export enum FolderPermission {
  READ = 'read',
  UPLOAD = 'upload',
  MANAGE = 'manage',
}

@Entity('file_folder_permissions')
export class FileFolderPermission {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  folder_id: number;

  @Column({ type: 'varchar', length: 20 })
  role: string;

  @Column({ type: 'enum', enum: FolderPermission })
  permission: FolderPermission;
}
