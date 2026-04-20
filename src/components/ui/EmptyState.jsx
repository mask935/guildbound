export default function EmptyState({ title, text }) {
  return (
    <div className="panel p-8 text-center">
      <h3 className="text-2xl font-bold">{title}</h3>
      <p className="mt-3 text-white/65">{text}</p>
    </div>
  );
}