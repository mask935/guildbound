export default function EventCalendarBoard({ events = [] }) {
  const grouped = events.reduce((acc, event) => {
    if (!acc[event.date]) {
      acc[event.date] = [];
    }
    acc[event.date].push(event);
    return acc;
  }, {});

  const dates = Object.keys(grouped).sort();

  return (
    <div className="panel p-6">
      <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">Calendar Board</p>
      <h3 className="mt-2 text-xl font-bold">Scheduled guild dates</h3>

      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {dates.map((date) => (
          <div key={date} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm font-semibold text-amber-200">{date}</p>

            <div className="mt-3 space-y-3">
              {grouped[date].map((event) => (
                <div key={event.id} className="rounded-xl border border-white/10 bg-black/20 p-3">
                  <p className="font-semibold">{event.title}</p>
                  <p className="mt-1 text-sm text-white/60">
                    {event.time} • {event.type}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}