import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollTop from "./ScrollTop";

export default function Layout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
      <ScrollTop />
    </>
  );
}
