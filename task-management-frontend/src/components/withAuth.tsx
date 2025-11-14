import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/router';
import { useEffect } from 'react';

const withAuth = (Component: React.ComponentType) => {

  const AuthenticatedComponent = (props: any) => {
    const { user, token, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
      if (!isLoading && !token) {
        router.replace('/');
      }
    }, [user, token, isLoading, router]);

    if (isLoading || !token) {
      return (
        <div className="flex items-center justify-center min-h-screen bg-gray-900">
          <p className="text-white">Chargement...</p>
        </div>
      );
    }

    return <Component {...props} />;
  };

  return AuthenticatedComponent;
};

export default withAuth;