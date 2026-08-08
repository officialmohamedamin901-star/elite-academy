import React, { createContext, useContext, useState, useEffect } from 'react';
import { CmsUser } from '../types';

interface AuthContextType {
  user: CmsUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password?: string) => Promise<boolean>;
  loginAsDemo: (role?: string) => void;
  logout: () => void;
  authError: string | null;
}

const DEFAULT_ADMIN: CmsUser = {
  id: 'usr-1',
  name: 'Dr. Abdiwahab Mohamed',
  username: 'admin',
  email: 'chairman@eliteacademy.ac.ke',
  role: 'Administrator',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  status: 'Active',
  lastLogin: 'Just now'
};

const DEFAULT_EDITOR: CmsUser = {
  id: 'usr-2',
  name: 'Mr. Hassan Ibrahim Noor',
  username: 'headteacher',
  email: 'headteacher@eliteacademy.ac.ke',
  role: 'Editor',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  status: 'Active',
  lastLogin: 'Just now'
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<CmsUser | null>(() => {
    const savedUser = localStorage.getItem('eia_cms_authenticated_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      localStorage.setItem('eia_cms_authenticated_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('eia_cms_authenticated_user');
    }
  }, [user]);

  const login = async (email: string, password?: string): Promise<boolean> => {
    setIsLoading(true);
    setAuthError(null);

    // Simulate standard security verification delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    // STRICT PASSCODE LOCK CHECK: Only 'elite2013' unlocks the CMS
    if (password === 'elite2013') {
      const authUser: CmsUser = {
        ...DEFAULT_ADMIN,
        email: email && email.includes('@') ? email : DEFAULT_ADMIN.email,
        lastLogin: new Date().toLocaleString()
      };
      setUser(authUser);
      setIsLoading(false);
      return true;
    } else {
      setAuthError('Access denied. Incorrect passcode. Use "elite2013" to unlock.');
      setIsLoading(false);
      return false;
    }
  };

  const loginAsDemo = (_role: string = 'Administrator') => {
    // Restricted: demo login requires full password authorization
    setAuthError('Demo access disabled. Please enter the authorized CMS password.');
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('eia_cms_authenticated_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        loginAsDemo,
        logout,
        authError
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
