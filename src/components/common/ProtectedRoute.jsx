import { Navigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext.jsx';

// Redirects to /login when nobody is signed in
export default function ProtectedRoute({ children }) {
  const { user } = useApp();
  return user ? children : <Navigate to="/login" replace />;
}
