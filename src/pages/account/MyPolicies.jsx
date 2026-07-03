import { useAuth } from '../../context/AuthContext';

export default function MyPolicies() {
  const { policies } = useAuth();

  return (
    <div>
      <h1>My Policies</h1>
      <p>All policies linked to your account.</p>

      <div className="table-wrap">
        <table className="account-table">
          <thead>
            <tr>
              <th>Policy Number</th>
              <th>Type</th>
              <th>Premium</th>
              <th>Status</th>
              <th>Renewal Date</th>
            </tr>
          </thead>
          <tbody>
            {policies.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.type}</td>
                <td>{p.premium}</td>
                <td>
                  <span className={`status-pill ${p.status.toLowerCase()}`}>{p.status}</span>
                </td>
                <td>{p.renewal}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
