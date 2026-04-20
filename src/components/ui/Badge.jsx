export default function Badge({ children }) {
  return (
    <span className="inline-flex rounded-full border border-amber-300/25 bg-amber-300/10 px-3 py-1 text-xs font-semibold text-amber-200">
      {children}
    </span>
  );
}