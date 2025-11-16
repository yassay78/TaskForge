import { useAuth } from '@/context/AuthContext';
import withAuth from '@/components/withAuth';
import { useEffect, useState, useCallback } from 'react';
import api from '@/utils/api';
import { Task, TaskPriority, Status } from '@/types'; // Assure-toi d'exporter Status de '@/types'
import TaskModal, { NewTaskData } from '@/components/TaskModal';

// IDs de statut (on suppose 1: À faire, 2: En cours, 3: Terminé)
const STATUS_TODO = 1;
const STATUS_IN_PROGRESS = 2;
const STATUS_DONE = 3;

function DashboardPage() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fonction pour charger les tâches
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

  // au chargement de la page charge les taches
  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Fonction de création de tâche
  const handleCreateTask = async (taskData: NewTaskData) => {
    if (!user) return;
    try {
      const taskResponse = await api.post('/tasks', {
        ...taskData,
        status_id: STATUS_TODO, // Toujours "À faire" au début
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

  // NOUVELLE FONCTION : Mise à jour du statut
  const handleUpdateStatus = async (taskToUpdate: Task) => {
    let newStatusId: number;

    // Détermine le nouveau statut
    if (taskToUpdate.status_id === STATUS_TODO) {
      newStatusId = STATUS_IN_PROGRESS;
    } else if (taskToUpdate.status_id === STATUS_IN_PROGRESS) {
      newStatusId = STATUS_DONE;
    } else {
      return; // Si c'est "Terminé", on ne fait rien
    }

    try {
      // 1. Appelle l'API PATCH
      await api.patch(`/tasks/${taskToUpdate.task_id}`, {
        status_id: newStatusId,
      });

      // 2. Rafraîchit la liste des tâches
      fetchTasks();
    } catch (err) {
      console.error("Erreur lors de la mise à jour du statut:", err);
      setError('Erreur lors de la mise à jour du statut.');
    }
  };

  // NOUVEAU : On filtre les tâches en 3 listes
  const todoTasks = tasks.filter(t => t.status_id === STATUS_TODO);
  const inProgressTasks = tasks.filter(t => t.status_id === STATUS_IN_PROGRESS);
  const doneTasks = tasks.filter(t => t.status_id === STATUS_DONE);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-blue-950 text-white">
      {/* Barre de navigation */}
      <nav className="bg-gray-800 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <span className="font-bold text-xl">TaskForge</span>
            </div>
            <div className="flex items-center">
              <span className="mr-4">
                Bonjour, {user?.username}
              </span>
              <button
                onClick={logout}
                className="px-3 py-2 bg-indigo-600 rounded-md text-sm font-medium hover:bg-indigo-700"
              >
                Déconnexion
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* contenu de la page */}
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        
        {/* En-tête avec le bouton "Nouvelle Tâche" */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Vos Tâches</h1>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-md font-medium"
          >
            + Nouvelle Tâche
          </button>
        </div>
        
        {error && <p className="text-red-400 mb-4">{error}</p>}

        {/* NOUVEAU : Affichage en colonnes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Colonne À FAIRE */}
          <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-4 text-center text-indigo-400">À Faire</h2>
            <div className="space-y-4">
              {todoTasks.length === 0 && <p className="text-gray-500 text-center text-sm">Aucune tâche</p>}
              {todoTasks.map((task) => (
                <TaskCard key={task.task_id} task={task} onUpdateStatus={handleUpdateStatus} />
              ))}
            </div>
          </div>

          {/* Colonne EN COURS */}
          <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-4 text-center text-yellow-400">En Cours</h2>
            <div className="space-y-4">
              {inProgressTasks.length === 0 && <p className="text-gray-500 text-center text-sm">Aucune tâche</p>}
              {inProgressTasks.map((task) => (
                <TaskCard key={task.task_id} task={task} onUpdateStatus={handleUpdateStatus} />
              ))}
            </div>
          </div>

          {/* Colonne TERMINÉ */}
          <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-4 text-center text-green-400">Terminé</h2>
            <div className="space-y-4">
              {doneTasks.length === 0 && <p className="text-gray-500 text-center text-sm">Aucune tâche</p>}
              {doneTasks.map((task) => (
                <TaskCard key={task.task_id} task={task} onUpdateStatus={handleUpdateStatus} />
              ))}
            </div>
          </div>

        </div>
      </main>

      {/* Affiche le Modal si isModalOpen est true */}
      {isModalOpen && (
        <TaskModal 
          onClose={() => setIsModalOpen(false)} 
          onSave={handleCreateTask}
        />
      )}
    </div>
  );
}

// NOUVEAU : Composant pour la carte de tâche
// (On le met dans le même fichier pour simplifier)
interface TaskCardProps {
  task: Task;
  onUpdateStatus: (task: Task) => void;
}

function TaskCard({ task, onUpdateStatus }: TaskCardProps) {
  return (
    <div className="bg-gray-700 p-4 rounded-lg shadow-md space-y-3">
      <h3 className="text-lg font-semibold text-white">{task.title}</h3>
      <p className="text-gray-300 text-sm">{task.description}</p>
      
      <div className="flex justify-between items-center pt-2">
        <span 
          className={`px-3 py-1 text-xs rounded-full ${
            task.priority === 'Élevée' ? 'bg-red-600' :
            task.priority === 'Moyenne' ? 'bg-yellow-600' : 'bg-green-600'
          }`}
        >
          {task.priority}
        </span>
        
        {/* NOUVEAU : Bouton pour mettre à jour (sauf si "Terminé") */}
        {task.status_id !== STATUS_DONE && (
          <button 
            onClick={() => onUpdateStatus(task)}
            className="px-2 py-1 bg-indigo-600 hover:bg-indigo-700 rounded-md text-xs"
          >
            Promouvoir
          </button>
        )}
      </div>
    </div>
  );
}

// envelopper la page avec le HOC
export default withAuth(DashboardPage);