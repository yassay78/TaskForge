import { TaskPriority } from '../entities/task.entity';

export class CreateTaskDto {
  title: string;
  description?: string;
  priority?: TaskPriority;
  due_date?: Date;
  
  status_id: number;
  project_id?: number;
}