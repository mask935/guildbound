import Button from "../ui/Button";
import RSVPControls from "./RSVPControls";

export default function GuildEventsPreview({
  events = [],
  onRSVPChange,
  onToggleReminder,
  onAttendReward,
}) {
  return (
    <div className="panel p-6">
      <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">Calendar</p>
      <h3 className="mt-2 text-xl font-bold">Upcoming events</h3>

      <div className="mt-5 space-y-4">
        {events.map((event) => (
          <div key={event.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h4 className="font-semibold">{event.title}</h4>
                <p className="mt-1 text-sm text-white/60">
                  {event.date} • {event.time}
                </p>
                <p className="mt-3 text-sm text-white/70">{event.description}</p>
              </div>

              <div className="flex flex-col items-end gap-2">
                <span className="rounded-full border border-purple-400/30 bg-purple-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-purple-200">
                  {event.type}
                </span>

                {event.rewardClaimed ? (
                  <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-100">
                    Reward Claimed
                  </span>
                ) : null}
              </div>
            </div>

            <div className="mt-4">
              <p className="mb-2 text-sm text-white/60">RSVP Status</p>
              <RSVPControls
                value={event.rsvpStatus}
                onChange={(next) => onRSVPChange(event.id, next)}
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <Button
                variant={event.reminderEnabled ? "primary" : "secondary"}
                onClick={() => onToggleReminder(event.id)}
              >
                {event.reminderEnabled ? "Reminder On" : "Enable Reminder"}
              </Button>

              <Button
                variant="secondary"
                onClick={() => onAttendReward(event.id)}
                disabled={event.rewardClaimed}
                className={event.rewardClaimed ? "cursor-not-allowed opacity-60" : ""}
              >
                {event.rewardClaimed ? "XP Claimed" : "Claim Event XP"}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}