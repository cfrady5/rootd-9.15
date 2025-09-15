import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { toast } from '@/components/ui/use-toast';

const AdminProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} />;
  }

  if (user.role !== 'admin') {
    toast({
      title: 'Access Denied',
      description: 'You do not have permission to view this page.',
      variant: 'destructive',
    });
    return <Navigate to="/" />;
  }

  return children;
};

export default AdminProtectedRoute;