import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Unique
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Task } from '../../tasks/entities/task.entity';

@Entity({ name: 'UserTasks' })
@Unique(['user_id', 'task_id'])
export class UserTask {

  @PrimaryGeneratedColumn({ name: 'user_task_id' })
  user_task_id: number;

  @Column({ name: 'user_id' })
  user_id: number;

  @Column({ name: 'task_id' })
  task_id: number;

  @CreateDateColumn({ name: 'assigned_at' })
  assigned_at: Date;

  @ManyToOne(() => User, (user) => user.user_tasks)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Task, (task) => task.user_tasks)
  @JoinColumn({ name: 'task_id' })
  task: Task;
}