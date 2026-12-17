import { Link, useNavigate } from 'react-router-dom';

export default function DashboardLayout({ children }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    navigate('/');
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0a1128' }}>
      <nav style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '1rem 2rem', background: '#0f1b3d', borderBottom: '1px solid #1e2a4a'
      }}>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <strong style={{ color: '#f5c542' }}>ELITE POLICY HUB</strong>
          <Link to="/dashboard" style={{ color: '#fff' }}>Dashboard</Link>
          <Link to="/dashboard/policies" style={{ color: '#fff' }}>My Policies</Link>
          <Link to="/dashboard/claims" style={{ color: '#fff' }}>My Claims</Link>
          <Link to="/dashboard/profile" style={{ color: '#fff' }}>Profile</Link>
        </div>
        <button onClick={handleLogout} style={{
          background: '#f5c542', border: 'none', padding: '0.5rem 1rem',
          borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold'
        }}>
          Log Out
        </button>
      </nav>
      <main style={{ padding: '2rem' }}>{children}</main>
    </div>
  );
}
