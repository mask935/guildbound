import PageBanner from "../components/ui/PageBanner";
import { assetMap } from "../data/assets";
import GuildHeader from "../components/guild/GuildHeader";
import GuildInfoPanel from "../components/guild/GuildInfoPanel";
import TreasuryPreview from "../components/guild/TreasuryPreview";
import GuildEventsPreview from "../components/guild/GuildEventsPreview";
import GuildBadgeStrip from "../components/guild/GuildBadgeStrip";
import TreasuryManager from "../components/guild/TreasuryManager";
import TreasuryAuditLog from "../components/guild/TreasuryAuditLog";
import GuildAchievements from "../components/guild/GuildAchievements";
import ActivityFeed from "../components/guild/ActivityFeed";
import NotificationCenter from "../components/guild/NotificationCenter";
import EventCreator from "../components/guild/EventCreator";
import EventCalendarBoard from "../components/guild/EventCalendarBoard";
import { useToast } from "../components/ui/ToastContext";
import { useApp } from "../store/AppContext";

export default function Guild() {
  const {
    guild,
    changeGuildRSVP,
    toggleGuildReminder,
    claimGuildEventReward,
    recordTreasuryEntry,
    createGuildEvent,
    markNotificationRead,
  } = useApp();

  const { showToast } = useToast();

  function handleRSVPChange(eventId, nextStatus) {
    changeGuildRSVP(eventId, nextStatus);
    showToast(`RSVP updated to ${nextStatus}.`, "success");
  }

  function handleToggleReminder(eventId) {
    toggleGuildReminder(eventId);
    showToast("Reminder preference updated.", "success");
  }

  function handleAttendReward(eventId) {
    const result = claimGuildEventReward(eventId);

    if (result.blocked) {
      showToast("This event reward has already been claimed.", "warning");
      return;
    }

    if (result.leveledUp) {
      window.setTimeout(() => {
        showToast(`Guild leveled up to ${result.nextLevel}!`, "success");
      }, 50);
    }

    showToast(`Guild earned 120 XP from ${result.event.title}.`, "success");
  }

  function handleTreasurySubmit(entry) {
    const result = recordTreasuryEntry(entry);

    if (result.leveledUp) {
      window.setTimeout(() => {
        showToast(`Guild leveled up to ${result.nextLevel}!`, "success");
      }, 50);
    }

    showToast("Treasury transaction recorded.", "success");
  }

  function handleCreateEvent(form) {
    createGuildEvent(form);
    showToast("Guild event created.", "success");
  }

  function handleMarkNotificationRead(notificationId) {
    markNotificationRead(notificationId);
    showToast("Notification marked as read.", "success");
  }

  return (
    <>
      <PageBanner
        image={assetMap.guildCloak}
        title="Guild hub"
        subtitle="Monitor guild prestige, treasury status, upcoming events, achievements, and live activity from one fantasy command space."
      />

      <section className="section-space pt-0">
        <div className="container-shell">
          <GuildHeader guild={guild} />

          <div className="mt-6">
            <GuildBadgeStrip
              badges={guild.unlockedBadges}
              activeBadge={guild.badge}
            />
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_1fr]">
            <GuildInfoPanel guild={guild} />
            <TreasuryPreview guild={guild} />
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
            <GuildEventsPreview
              events={guild.upcomingEvents}
              onRSVPChange={handleRSVPChange}
              onToggleReminder={handleToggleReminder}
              onAttendReward={handleAttendReward}
            />
            <EventCreator onSubmit={handleCreateEvent} />
          </div>

          <div className="mt-6">
            <EventCalendarBoard events={guild.upcomingEvents} />
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
            <TreasuryManager onSubmit={handleTreasurySubmit} />
            <NotificationCenter
              notifications={guild.notifications}
              onMarkRead={handleMarkNotificationRead}
            />
          </div>

          <div className="mt-6">
            <TreasuryAuditLog log={guild.treasuryLog} />
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_1fr]">
            <GuildAchievements achievements={guild.achievements} />
            <ActivityFeed items={guild.activityFeed} />
          </div>
        </div>
      </section>
    </>
  );
}