import { Link } from "react-router-dom";
import Button from "./Button";

export default function CallToAction() {
  return (
    <section className="section-space pt-0">
      <div className="container-shell">
        <div className="panel glow-purple p-8 md:p-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-amber-300/80">
            Ready to Begin?
          </p>
          <h2 className="text-3xl font-bold md:text-4xl">
            Your guild is waiting for its next legend.
          </h2>
          <p className="mt-4 max-w-2xl text-white/70">
            Jump into the dashboard, complete your first quests, and start shaping the identity of your guild.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/dashboard">
              <Button>Go to Dashboard</Button>
            </Link>
            <Link to="/guild">
              <Button variant="secondary">Visit Guild Hub</Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}