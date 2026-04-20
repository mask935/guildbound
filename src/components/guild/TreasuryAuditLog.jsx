export default function TreasuryAuditLog({ log = [] }) {
  return (
    <div className="panel p-6">
      <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">Audit Log</p>
      <h3 className="mt-2 text-xl font-bold">Recent treasury history</h3>

      <div className="mt-5 space-y-3">
        {log.map((entry) => (
          <div key={entry.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold">
                  {entry.type === "deposit" ? "Deposit" : "Withdrawal"} • {entry.itemName}
                </p>
                <p className="mt-1 text-sm text-white/60">
                  {entry.memberName} • {entry.timestamp}
                </p>
              </div>

              <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs uppercase tracking-wide text-white/70">
                {entry.category}
              </span>
            </div>

            <p className="mt-3 text-sm text-white/70">
              Quantity: <span className="font-semibold text-white">{entry.quantity}</span>
            </p>

            {entry.note ? (
              <p className="mt-2 text-sm text-white/60">{entry.note}</p>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}