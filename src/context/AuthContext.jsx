import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

const DEFAULT_POLICIES = [
  {
    id: 'POL-100234',
    type: 'Health Insurance',
    premium: '₹1,250 / month',
    status: 'Active',
    renewal: '12 Jan 2027',
  },
  {
    id: 'POL-100587',
    type: 'Car Insurance',
    premium: '₹850 / month',
    status: 'Active',
    renewal: '03 Sep 2026',
  },
  {
    id: 'POL-100912',
    type: 'Life Insurance',
    premium: '₹2,400 / month',
    status: 'Active',
    renewal: '28 Feb 2027',
  },
];

const DEFAULT_CLAIMS = [
  {
    id: 'CLM-90031',
    type: 'Health',
    dateFiled: '02 Apr 2026',
    status: 'Approved',
  },
  {
    id: 'CLM-90148',
    type: 'Vehicle',
    dateFiled: '19 May 2026',
    status: 'Pending',
  },
];

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

function nameFromEmail(email) {
  const local = email.split('@')[0] || 'Customer';
  return local
    .replace(/[._-]+/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(' ');
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadJSON('epx_user', null));
  const [loginOpen, setLoginOpen] = useState(false);
  const [policies] = useState(() => loadJSON('epx_policies', DEFAULT_POLICIES));
  const [claims, setClaims] = useState(() => loadJSON('epx_claims', DEFAULT_CLAIMS));

  useEffect(() => saveJSON('epx_policies', policies), [policies]);
  useEffect(() => saveJSON('epx_claims', claims), [claims]);
  useEffect(() => {
    if (user) saveJSON('epx_user', user);
    else localStorage.removeItem('epx_user');
  }, [user]);

  const login = (email) => {
    const newUser = { name: nameFromEmail(email), email, memberSince: 'Jul 2026' };
    setUser(newUser);
    setLoginOpen(false);
    return newUser;
  };

  const logout = () => setUser(null);

  const updateProfile = (updates) => setUser((prev) => (prev ? { ...prev, ...updates } : prev));

  const addClaim = (claim) => {
    const id = `CLM-${Math.floor(90000 + Math.random() * 9999)}`;
    setClaims((prev) => [
      { id, dateFiled: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }), status: 'Pending', ...claim },
      ...prev,
    ]);
  };

  const value = {
    user,
    login,
    logout,
    updateProfile,
    policies,
    claims,
    addClaim,
    loginOpen,
    openLogin: () => setLoginOpen(true),
    closeLogin: () => setLoginOpen(false),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
