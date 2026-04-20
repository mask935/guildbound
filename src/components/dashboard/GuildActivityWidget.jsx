export default function GuildActivityWidget({ items = [] }) {
  return (
    <div className="panel p-6">
      <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">Guild Activity</p>
      <h3 className="mt-2 text-xl font-bold">Latest movement</h3>

      <div className="mt-5 space-y-3">
        {items.slice(0, 4).map((item) => (
          <div key={item.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-white/80">{item.message}</p>
            <p className="mt-2 text-sm text-white/50">{item.timestamp}</p>
          </div>
        ))}
      </div>
    </div>
  );
}