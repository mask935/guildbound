import ProgressBar from "../ui/ProgressBar";
import { getLevelProgress } from "../../lib/utils";

export default function ProfileSummary({ user }) {
  const progress = getLevelProgress(user.xp, user.level);

  return (
    <div className="panel p-6">
      <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">Profile</p>
      <h2 className="mt-2 text-2xl font-bold">Welcome back, Traveler</h2>
      <p className="mt-2 text-white/65">
        Rank: <span className="font-semibold text-white">{user.rank}</span>
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-sm text-white/60">Level</p>
          <p className="mt-1 text-2xl font-bold">{user.level}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-sm text-white/60">XP</p>
          <p className="mt-1 text-2xl font-bold">{user.xp}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-sm text-white/60">Coins</p>
          <p className="mt-1 text-2xl font-bold">{user.coins}</p>
        </div>
      </div>

      <div className="mt-6">
        <ProgressBar value={progress} label="Progress to next threshold" />
      </div>
    </div>
  );
}