export enum TaskPriority {
  FAIBLE = 'Faible',
  MOYENNE = 'Moyenne',
  ELEVEE = 'Élevée',
}

export interface Status {
  status_id: number;
  status_name: string;
}

export interface Project {
  project_id: number;
  name: string;
}

export interface Task {
  task_id: number;
  title: string;
  description: string | null;
  priority: TaskPriority;
  due_date: string | null;
  created_at: string;
  updated_at: string;
  
  status: Status;
  project: Project | null;
  
  status_id: number;
  project_id: number | null;
}