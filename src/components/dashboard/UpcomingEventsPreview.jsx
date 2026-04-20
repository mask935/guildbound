export default function UpcomingEventsPreview({ events = [] }) {
  return (
    <div className="panel p-6">
      <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">Events</p>
      <h3 className="mt-2 text-xl font-bold">Upcoming guild events</h3>

      <div className="mt-5 space-y-3">
        {events.slice(0, 3).map((event) => (
          <div key={event.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="font-semibold">{event.title}</h4>
                <p className="mt-1 text-sm text-white/60">
                  {event.date} • {event.time}
                </p>
              </div>
              <span className="rounded-full border border-purple-400/30 bg-purple-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-purple-200">
                {event.type}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}