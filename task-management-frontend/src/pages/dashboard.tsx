import { useAuth } from '@/context/AuthContext';
import withAuth from '@/components/withAuth';
import { useEffect, useState, useCallback } from 'react';
import api from '@/utils/api';
import { Task, TaskPriority, Status } from '@/types';
import TaskModal, { NewTaskData } from '@/components/TaskModal';
import styles from './dashboard.module.css';

const STATUS_TODO = 1;
const STATUS_IN_PROGRESS = 2;
const STATUS_DONE = 3;

function DashboardPage() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // fonction pour charger les taches
  const fetchTasks = useCallback(async () => {
    if (!user) return; 
    try {
      const response = await api.get('/tasks', {
        params: { user_id: user.userId }
      });
      setTasks(response.data);
    } catch (err) {
      console.error("Erreur lors de la récupération des tâches:", err);
      setError('Impossible de charger les tâches.');
    }
  }, [user]);

  // Si on charge la page cela charge les taches
  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // fonction de création de tache
  const handleCreateTask = async (taskData: NewTaskData) => {
    if (!user) return;
    try {
      const taskResponse = await api.post('/tasks', {
        ...taskData,
        status_id: STATUS_TODO,
      });
      const newTask = taskResponse.data;

      await api.post('/user-tasks', {
        user_id: user.userId,
        task_id: newTask.task_id,
      });

      setIsModalOpen(false);
      fetchTasks(); 
    } catch (err) {
      console.error("Erreur lors de la création de la tâche:", err);
      setError('Erreur lors de la création de la tâche.');
    }
  };

  // Maj du statut
  const handleUpdateStatus = async (taskToUpdate: Task) => {
    let newStatusId: number;
    if (taskToUpdate.status_id === STATUS_TODO) newStatusId = STATUS_IN_PROGRESS;
    else if (taskToUpdate.status_id === STATUS_IN_PROGRESS) newStatusId = STATUS_DONE;
    else return;

    try {
      await api.patch(`/tasks/${taskToUpdate.task_id}`, {
        status_id: newStatusId,
      });
      fetchTasks();
    } catch (err) {
      setError('Erreur lors de la mise à jour du statut.');
    }
  };

  // Sépare les taches en 3 listes
  const todoTasks = tasks.filter(t => t.status_id === STATUS_TODO);
  const inProgressTasks = tasks.filter(t => t.status_id === STATUS_IN_PROGRESS);
  const doneTasks = tasks.filter(t => t.status_id === STATUS_DONE);

  return (
    <div className={styles.page}>
      {/* Nav bar */}
      <nav className={styles.navbar}>
        <div className={styles.navBrand}>TaskForge</div>
        <div className={styles.navUser}>
          <span>
            Bonjour, {user?.username}
          </span>
          <button
            onClick={logout}
            className={styles.logoutButton}
          >
            Déconnexion
          </button>
        </div>
      </nav>

      {/* contenu de la page */}
      <main className={styles.main}>
        
        {/* En-tête */}
        <div className={styles.header}>
          <h1 className={styles.title}>Vos Tâches</h1>
          <button
            onClick={() => setIsModalOpen(true)}
            className={styles.createButton}
          >
            + Nouvelle Tâche
          </button>
        </div>
        
        {error && <p className={styles.error}>{error}</p>}

        {/* Affichage en colonnes */}
        <div className={styles.columnsContainer}>
          
          {/* Colonne a faire */}
          <div className={styles.column}>
            <h2 className={`${styles.columnTitle} ${styles.todoTitle}`}>À Faire</h2>
            <div className={styles.tasksContainer}>
              {todoTasks.length === 0 && <p className={styles.emptyTasks}>Aucune tâche</p>}
              {todoTasks.map((task) => (
                <TaskCard key={task.task_id} task={task} onUpdateStatus={handleUpdateStatus} />
              ))}
            </div>
          </div>

          {/* Colonne en cours */}
          <div className={styles.column}>
            <h2 className={`${styles.columnTitle} ${styles.inProgressTitle}`}>En Cours</h2>
            <div className={styles.tasksContainer}>
              {inProgressTasks.length === 0 && <p className={styles.emptyTasks}>Aucune tâche</p>}
              {inProgressTasks.map((task) => (
                <TaskCard key={task.task_id} task={task} onUpdateStatus={handleUpdateStatus} />
              ))}
            </div>
          </div>

          {/* Colonne terminé */}
          <div className={styles.column}>
            <h2 className={`${styles.columnTitle} ${styles.doneTitle}`}>Terminé</h2>
            <div className={styles.tasksContainer}>
              {doneTasks.length === 0 && <p className={styles.emptyTasks}>Aucune tâche</p>}
              {doneTasks.map((task) => (
                <TaskCard key={task.task_id} task={task} onUpdateStatus={handleUpdateStatus} />
              ))}
            </div>
          </div>

        </div>
      </main>

      {/* Affiche le modal si ismodalopen est true */}
      {isModalOpen && (
        <TaskModal 
          onClose={() => setIsModalOpen(false)} 
          onSave={handleCreateTask}
        />
      )}
    </div>
  );
}

// Composant pour la carte de tache
interface TaskCardProps {
  task: Task;
  onUpdateStatus: (task: Task) => void;
}

function TaskCard({ task, onUpdateStatus }: TaskCardProps) {
  // détermine la classe de priorité
  const priorityClass = 
    task.priority === 'Élevée' ? styles.priorityHigh :
    task.priority === 'Moyenne' ? styles.priorityMedium :
    styles.priorityLow;

  return (
    <div className={styles.taskCard}>
      <h3 className={styles.taskTitle}>{task.title}</h3>
      <p className={styles.taskDescription}>{task.description}</p>
      
      <div className={styles.taskFooter}>
        <span className={`${styles.priorityBadge} ${priorityClass}`}>
          {task.priority}
        </span>
        
        {task.status_id !== STATUS_DONE && (
          <button 
            onClick={() => onUpdateStatus(task)}
            className={styles.promoteButton}
          >
            Promouvoir
          </button>
        )}
      </div>
    </div>
  );
}

// envelopper la page avec le hoc
export default withAuth(DashboardPage);