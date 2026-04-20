import Button from "../ui/Button";

export default function NotificationCenter({ notifications = [], onMarkRead }) {
  return (
    <div className="panel p-6">
      <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">Notifications</p>
      <h3 className="mt-2 text-xl font-bold">Guild alerts</h3>

      <div className="mt-5 space-y-3">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`rounded-2xl border p-4 ${
              notification.read
                ? "border-white/10 bg-white/5"
                : "border-purple-400/25 bg-purple-500/10"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="font-semibold">{notification.title}</h4>
                <p className="mt-2 text-sm text-white/70">{notification.text}</p>
              </div>

              {!notification.read ? (
                <Button variant="secondary" onClick={() => onMarkRead(notification.id)}>
                  Mark Read
                </Button>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}