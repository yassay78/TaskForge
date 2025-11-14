// Entité Status
export interface Status {
  status_id: number;
  status_name: string;
}

// Entité Project
export interface Project {
  project_id: number;
  name: string;
}

// Entité Task
export interface Task {
  task_id: number;
  title: string;
  description: string;
  priority: 'Faible' | 'Moyenne' | 'Élevée';
  due_date: string;
  created_at: string;
  updated_at: string;

  // Les objets qui seront rejoint par lapi
  status: Status;
  project: Project;
  
  // Les ID bruts
  status_id: number;
  project_id: number;
}