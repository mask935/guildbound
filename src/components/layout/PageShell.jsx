import Navbar from "./Navbar";
import Footer from "./Footer";

export default function PageShell({ children }) {
  return (
    <div className="min-h-screen bg-mist">
      <Navbar />
      <main className="relative z-10">{children}</main>
      <Footer />
    </div>
  );
}