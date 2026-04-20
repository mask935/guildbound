export default function GuildBadgeStrip({ badges = [], activeBadge }) {
  return (
    <div className="panel p-6">
      <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">Badges</p>
      <h3 className="mt-2 text-xl font-bold">Unlocked guild marks</h3>

      <div className="mt-5 flex flex-wrap gap-3">
        {badges.map((badge) => {
          const isActive = badge === activeBadge;

          return (
            <div
              key={badge}
              className={`rounded-full border px-4 py-2 text-sm font-semibold ${
                isActive
                  ? "border-amber-300/40 bg-amber-300/10 text-amber-100"
                  : "border-white/10 bg-white/5 text-white/75"
              }`}
            >
              {badge}
            </div>
          );
        })}
      </div>
    </div>
  );
}