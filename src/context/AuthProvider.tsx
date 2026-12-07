import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { AuthContext } from './AuthContext';
import {
  getCurrentUser,
  logout as logoutRequest,
} from '../services/authApi';
import type { AuthUser } from '../types/auth';

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [sessionError, setSessionError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function restoreSession() {
      try {
        const currentUser = await getCurrentUser(controller.signal);

        if (!controller.signal.aborted) {
          setUser(currentUser);
        }
      } catch {
        if (!controller.signal.aborted) {
          setSessionError(
            'Unable to check your session. Please try again.',
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void restoreSession();

    return () => {
      controller.abort();
    };
  }, []);

  function completeLogin(authenticatedUser: AuthUser) {
    setUser(authenticatedUser);
    setSessionError(null);
  }

  async function logout() {
    await logoutRequest();
    setUser(null);
    setSessionError(null);
  }

  return (
    <AuthContext
      value={{
        user,
        isLoading,
        sessionError,
        completeLogin,
        logout,
      }}
    >
      {children}
    </AuthContext>
  );
}