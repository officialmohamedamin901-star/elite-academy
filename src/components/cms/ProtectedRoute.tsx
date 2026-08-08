import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { CmsLayout } from '../../views/cms/CmsLayout';
import { LockScreen } from './LockScreen';

interface ProtectedRouteProps {
  onReturnToWebsite: () => void;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ onReturnToWebsite }) => {
  const { isAuthenticated, user } = useAuth();

  if (isAuthenticated && user) {
    return <CmsLayout onReturnToWebsite={onReturnToWebsite} />;
  }

  return <LockScreen onReturnToWebsite={onReturnToWebsite} />;
};



