export default function SettingsShell() {
  return (
    <div className="panel p-6">
      <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">Settings</p>
      <h3 className="mt-2 text-xl font-bold">Experience controls</h3>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="font-semibold">Sound Effects</p>
          <p className="mt-2 text-sm text-white/60">Toggle shell for later implementation.</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="font-semibold">Ambient Motion</p>
          <p className="mt-2 text-sm text-white/60">Visual controls placeholder for future polish.</p>
        </div>
      </div>
    </div>
  );
}