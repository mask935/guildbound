export default function StatCard({ label, value, hint }) {
  return (
    <div className="panel p-5">
      <p className="text-sm text-white/60">{label}</p>
      <h3 className="mt-2 text-2xl font-bold">{value}</h3>
      {hint ? <p className="mt-2 text-sm text-amber-200/70">{hint}</p> : null}
    </div>
  );
}