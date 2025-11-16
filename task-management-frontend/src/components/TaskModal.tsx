import { useState } from 'react';
import { TaskPriority } from '@/types';
import styles from './TaskModal.module.css';

interface TaskModalProps {
  onClose: () => void; // Fonction pour fermer le modal
  onSave: (taskData: NewTaskData) => void; // Fonction pour sauvegarder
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
    // Appelle onsave du dashboard
    onSave({ title, description, priority });
  };

  return (
    // Le fond noir
    <div className={styles.overlay} onClick={onClose}>
      
      {/* Le conteneur du Modal */}
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2 className={styles.modalTitle}>Créer une nouvelle tâche</h2>
        
        <form onSubmit={handleSubmit} className={styles.form}>
          {/* Titre */}
          <div>
            <label className={styles.label}>Titre</label>
            <input
              type="text"
              required
              className={styles.input}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* description */}
          <div>
            <label className={styles.label}>Description</label>
            <textarea
              className={styles.textarea}
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Priorité */}
          <div>
            <label className={styles.label}>Priorité</label>
            <select
              className={styles.select}
              value={priority}
              onChange={(e) => setPriority(e.target.value as TaskPriority)}
            >
              <option value={TaskPriority.FAIBLE}>Faible</option>
              <option value={TaskPriority.MOYENNE}>Moyenne</option>
              <option value={TaskPriority.ELEVEE}>Élevée</option>
            </select>
          </div>

          {/* Bouton annuler/sauvegarder */}
          <div className={styles.buttonsContainer}>
            <button
              type="button"
              onClick={onClose}
              className={`${styles.button} ${styles.cancelButton}`}
            >
              Annuler
            </button>
            <button
              type="submit"
              className={`${styles.button} ${styles.saveButton}`}
            >
              Sauvegarder
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}