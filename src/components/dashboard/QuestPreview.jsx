import { Link } from "react-router-dom";
import Button from "../ui/Button";

export default function QuestPreview({ quests = [] }) {
  const active = quests.filter((quest) => quest.accepted && !quest.completed).slice(0, 3);

  return (
    <div className="panel p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">Active Quests</p>
          <h3 className="mt-2 text-xl font-bold">Current mission board</h3>
        </div>
        <Link to="/quests">
          <Button variant="ghost" className="px-0 py-0">View all</Button>
        </Link>
      </div>

      <div className="mt-5 space-y-3">
        {active.length ? (
          active.map((quest) => (
            <div key={quest.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm text-white/55">{quest.type}</p>
              <h4 className="mt-1 font-semibold">{quest.title}</h4>
              <p className="mt-2 text-sm text-white/65">{quest.description}</p>
            </div>
          ))
        ) : (
          <p className="text-white/60">No active quests yet.</p>
        )}
      </div>
    </div>
  );
}