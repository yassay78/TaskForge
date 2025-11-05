import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ name: 'Status' }) // Nom de ta table SQL
export class Status {

  @PrimaryGeneratedColumn({ name: 'status_id' })
  status_id: number;

  @Column({ name: 'status_name', length: 50, unique: true })
  status_name: string;
}