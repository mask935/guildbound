import ProgressBar from "../ui/ProgressBar";
import { calculateGuildProgress } from "../../lib/guildUtils";

export default function GuildHeader({ guild }) {
  const progress = calculateGuildProgress(guild);

  return (
    <div className="panel p-6 md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">Guild Hub</p>
          <h1 className="mt-2 text-3xl font-bold md:text-4xl">{guild.name}</h1>
          <p className="mt-3 text-white/70">{guild.title}</p>
        </div>

        <div className="rounded-2xl border border-amber-300/20 bg-amber-300/10 px-4 py-3 text-sm font-semibold text-amber-100">
          Active Badge: {guild.badge}
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-sm text-white/60">Guild Level</p>
          <p className="mt-1 text-2xl font-bold">{guild.level}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-sm text-white/60">Members</p>
          <p className="mt-1 text-2xl font-bold">{guild.memberCount}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-sm text-white/60">Guild XP</p>
          <p className="mt-1 text-2xl font-bold">{guild.xp}</p>
        </div>
      </div>

      <div className="mt-6">
        <ProgressBar value={progress} label="Progress to next guild level" />
      </div>
    </div>
  );
}