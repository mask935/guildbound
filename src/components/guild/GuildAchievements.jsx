export default function GuildAchievements({ achievements = [] }) {
  return (
    <div className="panel p-6">
      <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">Achievements</p>
      <h3 className="mt-2 text-xl font-bold">Guild milestones</h3>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {achievements.map((achievement) => (
          <div
            key={achievement.id}
            className={`rounded-2xl border p-4 ${
              achievement.unlocked
                ? "border-emerald-400/25 bg-emerald-500/10"
                : "border-white/10 bg-white/5"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <h4 className="font-semibold">{achievement.title}</h4>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  achievement.unlocked
                    ? "bg-emerald-400/20 text-emerald-100"
                    : "bg-white/10 text-white/60"
                }`}
              >
                {achievement.unlocked ? "Unlocked" : "Locked"}
              </span>
            </div>
            <p className="mt-3 text-sm text-white/70">{achievement.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}