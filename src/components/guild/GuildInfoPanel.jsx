export default function GuildInfoPanel({ guild }) {
  return (
    <div className="panel p-6">
      <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">Overview</p>
      <h3 className="mt-2 text-xl font-bold">Guild Summary</h3>

      <div className="mt-5 space-y-3 text-white/70">
        <p>
          The guild is currently operating as a fantasy progression hub with strong foundations
          for future shared systems like raids, treasury logs, and RSVP planning.
        </p>
        <p>
          Current treasury: <span className="font-semibold text-white">{guild.treasurySummary.coins} coins</span>
        </p>
        <p>
          Materials stored: <span className="font-semibold text-white">{guild.treasurySummary.materials}</span>
        </p>
        <p>
          Relics secured: <span className="font-semibold text-white">{guild.treasurySummary.relics}</span>
        </p>
      </div>
    </div>
  );
}