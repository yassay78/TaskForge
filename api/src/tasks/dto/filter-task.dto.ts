import { TaskPriority } from '../entities/task.entity';

export class FilterTaskDto {
  status_id?: number;
  project_id?: number;
  priority?: TaskPriority;
  user_id?: number;
}