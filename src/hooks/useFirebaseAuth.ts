import { User, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { useCallback, useEffect, useState } from 'react';
import {
  auth,
  getFriendlyAuthError,
  isAuthorizedAdminUser,
  isFirebaseConfigured,
} from '../services/firebase';

export function useFirebaseAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(Boolean(isFirebaseConfigured && auth));
  const [isSubmittingAuth, setIsSubmittingAuth] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setAuthLoading(false);
      setUser(null);
      return;
    }

    const unsubscribe = onAuthStateChanged(
      auth,
      (nextUser) => {
        setUser(nextUser);
        setAuthLoading(false);
      },
      () => {
        setUser(null);
        setAuthLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const loginWithEmail = useCallback(async (email: string, password: string): Promise<boolean> => {
    if (!auth) {
      setAuthError('Firebase Authentication is not configured in this environment.');
      return false;
    }
    setIsSubmittingAuth(true);
    setAuthError(null);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      return true;
    } catch (error) {
      setAuthError(getFriendlyAuthError(error));
      return false;
    } finally {
      setIsSubmittingAuth(false);
    }
  }, []);

  const logout = useCallback(async () => {
    if (!auth) return;
    setAuthError(null);
    await signOut(auth);
  }, []);

  const clearAuthError = useCallback(() => {
    setAuthError(null);
  }, []);

  return {
    user,
    authLoading,
    isAuthorizedAdmin: isAuthorizedAdminUser(user),
    isFirebaseConfigured,
    isSubmittingAuth,
    authError,
    loginWithEmail,
    logout,
    clearAuthError,
  };
}
