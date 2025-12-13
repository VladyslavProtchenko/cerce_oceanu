'use client';

import { useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
      console.log('Auth state:', user ? 'Logged in' : 'Logged out');
    }
  }, [user, loading]);

  return <>{children}</>;
}

