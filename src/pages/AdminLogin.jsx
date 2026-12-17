import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Demo-only admin credentials (no backend involved).
const ADMIN_EMAIL = 'admin@elitepolicyhub.com';
const ADMIN_PASSWORD = 'admin123';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim().toLowerCase() !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
      setError('Invalid admin credentials.');
      return;
    }
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('role', 'admin');
    localStorage.setItem('username', 'Admin');
    navigate('/admin/dashboard');
  };

  return (
    <section
      style={{
        minHeight: 'calc(100vh - 80px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background:
          'linear-gradient(135deg, rgba(37,99,235,.10), rgba(59,130,246,.06))',
      }}
    >
      <div
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: '20px',
          padding: '36px',
          width: 'min(400px, 92%)',
          boxShadow: 'var(--shadow)',
        }}
      >
        <h2 style={{ marginBottom: '4px' }}>Admin Portal</h2>
        <p style={{ marginBottom: '24px' }}>
          Restricted access. Authorized personnel only.
        </p>

        {error && (
          <p
            style={{
              color: '#ef4444',
              background: 'rgba(239,68,68,.1)',
              border: '1px solid rgba(239,68,68,.3)',
              borderRadius: '10px',
              padding: '8px 12px',
              fontSize: '0.85rem',
              marginBottom: '16px',
            }}
          >
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '14px' }}>
          <input
            type="email"
            placeholder="Admin Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
          />
          <input
            type="password"
            placeholder="Password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
          />
          <button type="submit" className="btn">
            Log In
          </button>
        </form>

        <p style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: '18px' }}>
          Demo credentials: admin@elitepolicyhub.com / admin123
        </p>
      </div>
    </section>
  );
}

const inputStyle = {
  padding: '12px 14px',
  borderRadius: '12px',
  border: '1px solid var(--border)',
  background: 'var(--surface)',
  color: 'var(--text)',
};

