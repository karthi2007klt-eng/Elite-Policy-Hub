<<<<<<< HEAD
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollTop from "./ScrollTop";

export default function Layout({ children }) {
  return (
    <>
      <Navbar />
=======
import { useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import LoginModal from './LoginModal';
import ScrollTop from './ScrollTop';

export default function Layout({ children }) {
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <>
      <Navbar onLoginClick={() => setLoginOpen(true)} />
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
>>>>>>> bb358884608813b113bafbc2fc0017a924ae7890
      {children}
      <Footer />
      <ScrollTop />
    </>
  );
}
