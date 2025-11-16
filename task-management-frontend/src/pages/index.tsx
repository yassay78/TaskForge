import { useState } from 'react'; // Pour mettre en memoire
import api from '@/utils/api';
import { useRouter } from 'next/router';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      // appel a l'api nestjs
      const response = await api.post('/auth/login', {
        username: username,
        password: password,
      });

      // On recupere le token
      const token = response.data.access_token;
      
      // On le stock dans le localsorage
      localStorage.setItem('taskforge_token', token);

      console.log("Connexion réussie ! token:", token);
      
      // Redirection vers dashboard
      router.push('/dashboard');

    } catch (err) {
      console.error(err);
      setError("Nom d'utilisateur ou mot de passe incorrect.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 to-blue-950 text-white">
      <div className="w-full max-w-md p-8 bg-gray-800 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-6">TaskForge - Connexion</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300">Nom d'utilisateur</label>
            <input
              type="text"
              required
              className="w-full px-3 py-2 mt-1 text-gray-900 rounded-md"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300">Mot de passe</label>
            <input
              type="password"
              required
              className="w-full px-3 py-2 mt-1 text-gray-900 rounded-md"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <button
            type="submit"
            className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 rounded-md font-bold transition"
          >
            Se connecter
          </button>
        </form>
      </div>
    </div>
  );
}