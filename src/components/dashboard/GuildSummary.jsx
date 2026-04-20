import { Link } from "react-router-dom";
import Button from "../ui/Button";
import ProgressBar from "../ui/ProgressBar";

export default function GuildSummary({ guild }) {
  const progress = Math.round((guild.xp / guild.xpToNextLevel) * 100);

  return (
    <div className="panel p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">Guild</p>
          <h3 className="mt-2 text-xl font-bold">{guild.name}</h3>
          <p className="mt-2 text-white/65">{guild.title}</p>
        </div>
        <Link to="/guild">
          <Button variant="ghost" className="px-0 py-0">Guild hub</Button>
        </Link>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-sm text-white/60">Guild Level</p>
          <p className="mt-1 text-2xl font-bold">{guild.level}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-sm text-white/60">Members</p>
          <p className="mt-1 text-2xl font-bold">{guild.memberCount}</p>
        </div>
      </div>

      <div className="mt-5">
        <ProgressBar value={progress} label="Guild XP progress" />
      </div>
    </div>
  );
}