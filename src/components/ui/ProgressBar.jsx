export default function ProgressBar({ value = 0, label }) {
  return (
    <div className="w-full">
      {label ? (
        <div className="mb-2 flex items-center justify-between text-sm text-white/70">
          <span>{label}</span>
          <span>{value}%</span>
        </div>
      ) : null}
      <div className="h-3 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-amber-300 via-purple-400 to-violet-500 transition-all duration-500"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}