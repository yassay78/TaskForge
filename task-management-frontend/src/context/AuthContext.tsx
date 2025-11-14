import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import api from '@/utils/api';
import { useRouter } from 'next/router';
import { jwtDecode } from 'jwt-decode';

interface User {
  username: string;
  userId: number;
}

interface DecodedToken {
  sub: number;
  username: string;
  iat: number;
  exp: number;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (token: string) => void;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const isTokenExpired = (token: string): boolean => {
  try {
    const decodedToken = jwtDecode<DecodedToken>(token);
    const currentTime = Date.now() / 1000;
    return decodedToken.exp < currentTime;
  } catch (error) {
    return true;
  }
};


export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const storedToken = localStorage.getItem('taskforge_token');
    
    if (storedToken && !isTokenExpired(storedToken)) {
      try {
        const decodedToken = jwtDecode<DecodedToken>(storedToken);
        setUser({ userId: decodedToken.sub, username: decodedToken.username });
        setToken(storedToken);
        api.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
      } catch (error) {
        localStorage.removeItem('taskforge_token');
      }
    } else if (storedToken) {
      localStorage.removeItem('taskforge_token');
    }
    
    setIsLoading(false);
  }, []);

  const login = (token: string) => {
    try {
      if (isTokenExpired(token)) {
        throw new Error("Token fourni est déjà expiré");
      }

      const decodedToken = jwtDecode<DecodedToken>(token);
      setUser({ userId: decodedToken.sub, username: decodedToken.username });
      setToken(token);
      localStorage.setItem('taskforge_token', token);
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      router.push('/dashboard');
    } catch (error) {
       console.error("Token invalide lors du login", error);
       logout();
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('taskforge_token');
    delete api.defaults.headers.common['Authorization'];
    router.push('/');
  };

  const value = { user, token, login, logout, isLoading };

  return (
    <AuthContext.Provider value={value}>
      {!isLoading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  return context;
}