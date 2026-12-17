import { useNavigate } from 'react-router-dom';

const stats = [
  { label: 'Total Customers', value: 128, icon: '👥' },
  { label: 'Active Policies', value: 342, icon: '📄' },
  { label: 'Pending Claims', value: 9, icon: '⏳' },
  { label: 'Claims Settled', value: 214, icon: '✅' },
];

const recentClaims = [
  { id: 'CLM-501', customer: 'Ravi Kumar', type: 'Health', status: 'Under Review' },
  { id: 'CLM-502', customer: 'Anita Sharma', type: 'Vehicle', status: 'Pending Docs' },
  { id: 'CLM-503', customer: 'Mohammed Ali', type: 'Life', status: 'Approved' },
  { id: 'CLM-504', customer: 'Priya Nair', type: 'Travel', status: 'Submitted' },
];

const statusColors = {
  'Under Review': { bg: 'rgba(245,158,11,.12)', color: '#f59e0b' },
  'Pending Docs': { bg: 'rgba(239,68,68,.12)', color: '#ef4444' },
  'Approved': { bg: 'rgba(34,197,94,.12)', color: '#22c55e' },
  'Submitted': { bg: 'rgba(37,99,235,.12)', color: 'var(--primary)' },
};

export default function AdminDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('role');
    localStorage.removeItem('username');
    navigate('/');
  };

  return (
    <section className="section">
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            marginBottom: '32px',
          }}
        >
          <div>
            <h2 style={{ marginBottom: '4px' }}>Admin Dashboard</h2>
            <p style={{ margin: 0 }}>
              Overview of customers, policies, and claims across Elite Policy Hub.
            </p>
          </div>
          <button className="btn secondary" onClick={handleLogout} type="button">
            Log Out
          </button>
        </div>

        <div className="cards" style={{ marginBottom: '40px' }}>
          {stats.map((item) => (
            <div className="card" key={item.label}>
              <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{item.icon}</div>
              <h3 style={{ margin: '0 0 4px' }}>{item.value}</h3>
              <p style={{ margin: 0 }}>{item.label}</p>
            </div>
          ))}
        </div>

        <h3 style={{ marginBottom: '16px' }}>Recent Claims</h3>
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <th style={thStyle}>Claim ID</th>
                <th style={thStyle}>Customer</th>
                <th style={thStyle}>Type</th>
                <th style={thStyle}>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentClaims.map((c) => {
                const colors = statusColors[c.status] || {
                  bg: 'rgba(148,163,184,.12)',
                  color: 'var(--muted)',
                };
                return (
                  <tr key={c.id} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={tdStyle}>{c.id}</td>
                    <td style={tdStyle}>{c.customer}</td>
                    <td style={tdStyle}>{c.type}</td>
                    <td style={tdStyle}>
                      <span
                        style={{
                          background: colors.bg,
                          color: colors.color,
                          padding: '4px 10px',
                          borderRadius: '999px',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                        }}
                      >
                        {c.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

const thStyle = {
  textAlign: 'left',
  padding: '14px 20px',
  color: 'var(--muted)',
  fontSize: '0.85rem',
  textTransform: 'uppercase',
  letterSpacing: '0.03em',
};

const tdStyle = {
  padding: '14px 20px',
  color: 'var(--text)',
};