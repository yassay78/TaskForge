import { useState } from 'react';
import { TaskPriority } from '@/types';

// props = ce que le composant a besoin de savoir
interface TaskModalProps {
  onClose: () => void; // Pour fermer le modal
  onSave: (taskData: NewTaskData) => void; // Pour sauvegarder
}

// Les données que le formulaire va renvoyer
export interface NewTaskData {
  title: string;
  description: string;
  priority: TaskPriority;
}

export default function TaskModal({ onClose, onSave }: TaskModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState(TaskPriority.MOYENNE);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Appelle la fonction onSave
    onSave({ title, description, priority });
  };

  return (
    // Le fond
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
      
      {/* Le conteneur du Modal */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-xl w-full max-w-lg">
        <h2 className="text-2xl font-bold mb-4 text-white">Créer une nouvelle tâche</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Titre */}
          <div>
            <label className="block text-sm font-medium text-gray-300">Titre</label>
            <input
              type="text"
              required
              className="w-full px-3 py-2 mt-1 text-gray-900 rounded-md"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-300">Description</label>
            <textarea
              className="w-full px-3 py-2 mt-1 text-gray-900 rounded-md"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Les priorité */}
          <div>
            <label className="block text-sm font-medium text-gray-300">Priorité</label>
            <select
              className="w-full px-3 py-2 mt-1 text-gray-900 rounded-md"
              value={priority}
              onChange={(e) => setPriority(e.target.value as TaskPriority)}
            >
              <option value={TaskPriority.FAIBLE}>Faible</option>
              <option value={TaskPriority.MOYENNE}>Moyenne</option>
              <option value={TaskPriority.ELEVEE}>Élevée</option>
            </select>
          </div>

          {/* Boutons Annuler / Sauvegarder */}
          <div className="flex justify-end space-x-4 pt-4">
            <button
              type="button"
              onClick={onClose} // Bouton pour close
              className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded-md"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-md"
            >
              Sauvegarder
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}