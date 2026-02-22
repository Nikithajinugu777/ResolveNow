import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, requireRole }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  if (requireRole && user.userType !== requireRole) {
    if (requireRole === 'admin') return <Navigate to="/dashboard" replace />;
    if (requireRole === 'agent') return <Navigate to="/dashboard" replace />;
    return <Navigate to="/" replace />;
  }
  return children;
}
