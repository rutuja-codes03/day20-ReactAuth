import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');   // Clear token
    localStorage.removeItem('user');    // Clear user info
    navigate('/login');                  // Redirect to login
  };

  return (
    <nav style={{ padding: '12px 24px', background: '#333', color: '#fff', display: 'flex', gap: '16px', alignItems: 'center' }}>
      <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>Home</Link>
      <Link to="/products" style={{ color: '#fff', textDecoration: 'none' }}>Products</Link>

      {/* Show Logout only when logged in */}
      {token && (
        <button
          onClick={handleLogout}
          style={{ marginLeft: 'auto', padding: '6px 14px', cursor: 'pointer' }}
        >
          Logout
        </button>
      )}

      {!token && (
        <>
          <Link to="/login" style={{ color: '#fff', textDecoration: 'none', marginLeft: 'auto' }}>Login</Link>
          <Link to="/signup" style={{ color: '#fff', textDecoration: 'none' }}>Sign Up</Link>
        </>
      )}
    </nav>
  );
}

export default Navbar;