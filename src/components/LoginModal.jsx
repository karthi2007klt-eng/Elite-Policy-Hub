import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
<<<<<<< HEAD

export default function LoginModal({ open, onClose }) {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Demo-only auth: no backend call, just mark the user as logged in.
    const username = email.split('@')[0] || 'Customer';
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('username', username);
    onClose();
=======
import { useAuth } from '../context/AuthContext';

export default function LoginModal({ open, onClose }) {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email);
    onClose();
    setEmail('');
>>>>>>> bb358884608813b113bafbc2fc0017a924ae7890
    navigate('/dashboard');
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className={`login-modal${open ? ' open' : ''}`}
      aria-hidden={!open}
      onClick={handleBackdropClick}
    >
      <div className="login-card">
        <button
          className="close-btn"
          aria-label="Close login"
          onClick={onClose}
          type="button"
        >
          &times;
        </button>
        <h3>Customer Login</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input type="password" placeholder="Password" required minLength={6} />
          <button type="submit" className="btn">Login</button>
        </form>
      </div>
    </div>
  );
}
