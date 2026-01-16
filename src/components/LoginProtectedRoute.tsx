import { ReactNode } from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

interface ProtectedRouteProps {
  children: ReactNode;
}

const LoginProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const isAuthenticated = useSelector(
    (state: any) => state.user.isAuthenticated
  );

  return isAuthenticated ?  <Navigate to="/templateselection" replace /> : <>{children}</>;
};

export default LoginProtectedRoute;
