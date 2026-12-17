<<<<<<< HEAD
import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import Layout from "./components/Layout";
import DashboardLayout from "./components/DashboardLayout";
import RequireAuth from "./components/RequireAuth";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Claims from "./pages/Claims";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function ScrollToTopOnNavigate() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
=======
import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import AccountLayout from './components/AccountLayout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Claims from './pages/Claims';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import PolicyLookup from './pages/PolicyLookup';
import Dashboard from './pages/account/Dashboard';
import MyPolicies from './pages/account/MyPolicies';
import ClaimHistory from './pages/account/ClaimHistory';
import Profile from './pages/account/Profile';

function ScrollToTopOnNavigate() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
>>>>>>> bb358884608813b113bafbc2fc0017a924ae7890
  return null;
}

export default function App() {
  return (
<<<<<<< HEAD
    <ThemeProvider>
      <ScrollToTopOnNavigate />
      <Routes>
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/about" element={<Layout><About /></Layout>} />
        <Route path="/services" element={<Layout><Services /></Layout>} />
        <Route path="/claims" element={<Layout><Claims /></Layout>} />
        <Route path="/contact" element={<Layout><Contact /></Layout>} />
        <Route path="/faq" element={<Layout><FAQ /></Layout>} />
        <Route path="/privacy" element={<Layout><Privacy /></Layout>} />
        <Route path="/terms" element={<Layout><Terms /></Layout>} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/dashboard"
          element={
            <RequireAuth>
              <DashboardLayout>
                <Dashboard />
              </DashboardLayout>
            </RequireAuth>
          }
        />
      </Routes>
    </ThemeProvider>
=======
    <AuthProvider>
      <ThemeProvider>
        <ScrollToTopOnNavigate />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/claims" element={<Claims />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/policy-lookup" element={<PolicyLookup />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <AccountLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="policies" element={<MyPolicies />} />
              <Route path="claims" element={<ClaimHistory />} />
              <Route path="profile" element={<Profile />} />
            </Route>
          </Routes>
        </Layout>
      </ThemeProvider>
    </AuthProvider>
>>>>>>> bb358884608813b113bafbc2fc0017a924ae7890
  );
}
