import { createContext, useContext, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { login as loginAction, logout as logoutAction, fetchProfile } from '@/redux/authSlice';
import * as authService from '@/services/authService';
// Define our types
interface User {
  id: string;
  name: string;
  email: string;
  role: 'CANDIDAT' | 'RECRUTEUR' | 'ADMIN';
  profilePicture?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, role: 'candidate' | 'recruiter') => Promise<void>;
  logout: () => void;
}

// Create context
const AuthContext = createContext<AuthContextType | null>(null);

// Mock users for demonstration
const mockUsers: never[] = [];


// Provider component
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const { user, loading } = useAppSelector((state: any) => state.auth);

  // Check for saved user on initial load
  useEffect(() => {
    dispatch(fetchProfile());
  }, [dispatch]);

  // Login function
  const login = async (email: string, password: string) => {
    await dispatch(loginAction({ email, password })).unwrap();
  };

  // Register function
  const register = async (name: string, email: string, password: string, role: 'candidate' | 'recruiter') => {
    await authService.register({ name, email, password, role });
    await login(email, password);
  };

  // Logout function
  const logout = async () => {
    await authService.logout();
    dispatch(logoutAction());
  };

  return (
    <AuthContext.Provider
      value={{
        user: user as User | null,
        isAuthenticated: !!user,
        isLoading: loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to use the auth context
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === null) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}