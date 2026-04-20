export default function TreasuryPreview({ guild }) {
  return (
    <div className="panel p-6">
      <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">Treasury</p>
      <h3 className="mt-2 text-xl font-bold">Treasury overview</h3>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-sm text-white/60">Coins</p>
          <p className="mt-1 text-2xl font-bold">{guild.treasurySummary.coins}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-sm text-white/60">Materials</p>
          <p className="mt-1 text-2xl font-bold">{guild.treasurySummary.materials}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-sm text-white/60">Relics</p>
          <p className="mt-1 text-2xl font-bold">{guild.treasurySummary.relics}</p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/65">
        Deposits and withdrawals now feed into live guild resources and can also push guild XP progression.
      </div>
    </div>
  );
}