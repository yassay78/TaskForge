import { useState } from 'react';
import api from '@/utils/api';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import styles from './index.module.css'; 

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const response = await api.post('/auth/login', {
        username: username,
        password: password,
      });
      const token = response.data.access_token;
      
      login(token); 

    } catch (err) {
      setError("Nom d'utilisateur ou mot de passe incorrect.");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.loginBox}>
        <h2 className={styles.title}>TaskForge - Connexion</h2>
        
        <form className={styles.form} onSubmit={handleSubmit}>
          <div>
            <label htmlFor="username" className={styles.label}>
              Nom d'utilisateur
            </label>
            <input
              id="username"
              type="text"
              required
              className={styles.input}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="password" className={styles.label}>
              Mot de passe
            </label>
            <input
              id="password"
              type="password"
              required
              className={styles.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <p className={styles.error}>
              {error}
            </p>
          )}

          <div>
            <button type="submit" className={styles.button}>
              Se connecter
            </button>
          </div>
        </form>

        <p className={styles.link}>
          Pas encore de compte ?{' '}
          <Link href="/register" className={styles.linkA}>
            S'inscrire
          </Link>
        </p>
      </div>
    </div>
  );
}