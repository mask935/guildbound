import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="section-space">
      <div className="container-shell">
        <div className="panel p-8 text-center">
          <h1 className="page-title">Page Not Found</h1>
          <p className="mt-4 text-white/70">The path you entered does not exist.</p>
          <Link to="/" className="mt-6 inline-block rounded-full bg-white/10 px-5 py-3">
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}