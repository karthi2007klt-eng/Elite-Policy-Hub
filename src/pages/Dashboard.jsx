import { useNavigate } from 'react-router-dom';

const summary = [
  { label: 'Active Policies', value: 3, icon: '📄' },
  { label: 'Total Claims', value: 2, icon: '📝' },
  { label: 'Active Claims', value: 1, icon: '⏳' },
];

const policies = [
  { id: 'PLC-1001', type: 'Health Insurance', status: 'Active', premium: '₹4,200 / yr' },
  { id: 'PLC-1002', type: 'Vehicle Insurance', status: 'Active', premium: '₹2,800 / yr' },
  { id: 'PLC-1003', type: 'Life Insurance', status: 'Active', premium: '₹9,500 / yr' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const username = localStorage.getItem('username') || 'there';

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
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
            <h2 style={{ marginBottom: '4px' }}>Welcome back, {username}</h2>
            <p style={{ margin: 0 }}>
              Here's a quick overview of your policies and claims.
            </p>
          </div>
          <button className="btn secondary" onClick={handleLogout} type="button">
            Log Out
          </button>
        </div>

        {/* Summary cards */}
        <div className="cards" style={{ marginBottom: '40px' }}>
          {summary.map((item) => (
            <div className="card" key={item.label}>
              <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{item.icon}</div>
              <h3 style={{ margin: '0 0 4px' }}>{item.value}</h3>
              <p style={{ margin: 0 }}>{item.label}</p>
            </div>
          ))}
        </div>

        {/* Policies table */}
        <h3 style={{ marginBottom: '16px' }}>Your Policies</h3>
        <div
          className="card"
          style={{ padding: 0, overflow: 'hidden', marginBottom: '40px' }}
        >
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <th style={thStyle}>Policy ID</th>
                <th style={thStyle}>Type</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Premium</th>
              </tr>
            </thead>
            <tbody>
              {policies.map((p) => (
                <tr key={p.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={tdStyle}>{p.id}</td>
                  <td style={tdStyle}>{p.type}</td>
                  <td style={tdStyle}>
                    <span
                      style={{
                        background: 'rgba(37,99,235,.12)',
                        color: 'var(--primary)',
                        padding: '4px 10px',
                        borderRadius: '999px',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                      }}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td style={tdStyle}>{p.premium}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button className="btn" onClick={() => navigate('/claims')} type="button">
          File a New Claim
        </button>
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
