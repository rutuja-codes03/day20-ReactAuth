import { Navigate } from 'react-router-dom';

function PrivateRoute({ children }) {
  const token = localStorage.getItem('token');

  // If token exists, show the page. If not, redirect to /login
  return token ? children : <Navigate to="/login" />;
}

export default PrivateRoute;