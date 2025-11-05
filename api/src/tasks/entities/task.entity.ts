import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  CreateDateColumn, 
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany
} from 'typeorm';
import { Project } from '../../projects/entities/project.entity';
import { Status } from '../../status/entities/status.entity';
import { UserTask } from '../../user-tasks/entities/user-task.entity';

export enum TaskPriority {
  FAIBLE = 'Faible',
  MOYENNE = 'Moyenne',
  ELEVEE = 'Élevée',
}

@Entity({ name: 'Tasks' })
export class Task {

  @PrimaryGeneratedColumn({ name: 'task_id' })
  task_id: number;

  @Column({ length: 255 })
  title: string;

  // ... (toutes tes autres colonnes : description, priority, etc...)
  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    type: 'enum',
    enum: TaskPriority,
    default: TaskPriority.MOYENNE,
  })
  priority: TaskPriority;

  @Column({ type: 'datetime', nullable: true, name: 'due_date' })
  due_date: Date;

  @CreateDateColumn({ name: 'created_at' })
  created_at: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updated_at: Date;

  @Column({ name: 'status_id' })
  status_id: number;

  @ManyToOne(() => Status)
  @JoinColumn({ name: 'status_id' })
  status: Status;

  @Column({ name: 'project_id', nullable: true })
  project_id: number;

  @ManyToOne(() => Project)
  @JoinColumn({ name: 'project_id' })
  project: Project;

  @OneToMany(() => UserTask, (userTask) => userTask.task)
  user_tasks: UserTask[];
}