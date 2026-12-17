import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../api";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await loginUser(username, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a1128" }}>
      <div style={{ maxWidth: "400px", width: "100%", padding: "2.5rem", background: "#0f1b3d", borderRadius: "12px", color: "#fff", boxShadow: "0 10px 40px rgba(0,0,0,0.4)" }}>
        <Link to="/" style={{ color: "#f5c542", textDecoration: "none", fontSize: "0.9rem" }}>&larr; Back to Home</Link>
        <h2 style={{ marginTop: "1rem" }}>Customer Login</h2>
        {error && <p style={{ color: "#ff6b6b" }}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required style={{ width: "100%", padding: "0.7rem", marginBottom: "1rem", borderRadius: "6px", border: "none" }} />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ width: "100%", padding: "0.7rem", marginBottom: "1rem", borderRadius: "6px", border: "none" }} />
          <button type="submit" style={{ width: "100%", padding: "0.8rem", background: "#f5c542", border: "none", borderRadius: "6px", fontWeight: "bold", cursor: "pointer" }}>Login</button>
        </form>
        <p style={{ marginTop: "1.5rem", textAlign: "center" }}>No account? <Link to="/signup" style={{ color: "#f5c542" }}>Sign up</Link></p>
      </div>
    </div>
  );
}
