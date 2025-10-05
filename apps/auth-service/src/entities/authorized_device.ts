import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity({ name: 'authorized_devices' })
export class AuthorizedDevice {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255, unique: true })
  device_id: string;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;
}
