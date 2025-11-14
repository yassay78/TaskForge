import { useAuth } from '@/context/AuthContext';
import withAuth from '@/components/withAuth';
import { useEffect, useState, useCallback } from 'react';
import api from '@/utils/api';
import { Task, TaskPriority } from '@/types';
import TaskModal, { NewTaskData } from '@/components/TaskModal';

function DashboardPage() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // On extrait la fonction fetchtasks pour pouvoir la re appeler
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

  // au chargement de la page, charge les taches
  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleCreateTask = async (taskData: NewTaskData) => {
    if (!user) return;

    try {
      // Cree la tâche (avec status_id: 1 = 'À faire')
      const taskResponse = await api.post('/tasks', {
        ...taskData,
        status_id: 1, 
      });
      const newTask = taskResponse.data;

      // Assigne la tache à l'utilisateur connecté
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

  return (
    <div className="min-h-screen bg-gray-900 text-white">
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

      {/* Contenu de la page */}
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        
        {/* Entete avec le bouton "Nouvelle tache" */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Vos Tâches</h1>
          <button
            onClick={() => setIsModalOpen(true)} // Ouvre le modal
            className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-md font-medium"
          >
            + Nouvelle Tâche
          </button>
        </div>
        
        {/* Grille des taches */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {error && <p className="text-red-400">{error}</p>}

          {!error && tasks.length === 0 && (
            <p className="text-gray-400">Vous n'avez aucune tâche assignée pour le moment.</p>
          )}

          {tasks.map((task) => (
            <div 
              key={task.task_id} 
              className="bg-gray-800 p-5 rounded-lg shadow-lg space-y-3"
            >
              <h3 className="text-xl font-semibold text-white">{task.title}</h3>
              <p className="text-gray-400">{task.description}</p>
              
              <div className="flex justify-between items-center pt-2">
                <span 
                  className={`px-3 py-1 text-sm rounded-full ${
                    task.priority === 'Élevée' ? 'bg-red-600' :
                    task.priority === 'Moyenne' ? 'bg-yellow-600' : 'bg-green-600'
                  }`}
                >
                  {task.priority}
                </span>
                
                <span className="text-sm font-medium text-indigo-400">
                  {task.status.status_name}
                </span>
              </div>
            </div>
          ))}

        </div>
      </main>

      {isModalOpen && (
        <TaskModal 
          onClose={() => setIsModalOpen(false)} 
          onSave={handleCreateTask}
        />
      )}
    </div>
  );
}

export default withAuth(DashboardPage);