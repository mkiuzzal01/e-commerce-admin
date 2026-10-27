import type { ReactNode } from 'react';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { logout, useCurrentToken } from '../redux/features/auth/authSlice';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const dispatch = useAppDispatch();
  const token = useAppSelector(useCurrentToken);
  if (!token) {
    dispatch(logout());
    return <Navigate to={'/'} replace={true} />;
  }
  return children;
};

export default ProtectedRoute;
