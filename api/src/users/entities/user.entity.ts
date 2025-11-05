import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  CreateDateColumn, 
  UpdateDateColumn,
  Unique,
  OneToMany
} from 'typeorm';
import { UserTask } from '../../user-tasks/entities/user-task.entity';

@Entity({ name: 'Users' })
@Unique(['username'])
@Unique(['email'])
export class User {

  @PrimaryGeneratedColumn({ name: 'user_id' })
  user_id: number;

  @Column({ length: 100 })
  username: string;

  @Column({ length: 255 })
  email: string;

  @Column({ name: 'password', length: 255 })
  password_hash?: string;

  @CreateDateColumn({ name: 'created_at' })
  created_at: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updated_at: Date;

  @OneToMany(() => UserTask, (userTask) => userTask.user)
  user_tasks: UserTask[];
}