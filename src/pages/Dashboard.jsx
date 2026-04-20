import PageBanner from "../components/ui/PageBanner";
import { assetMap } from "../data/assets";
import ProfileSummary from "../components/dashboard/ProfileSummary";
import QuestPreview from "../components/dashboard/QuestPreview";
import CardPreview from "../components/dashboard/CardPreview";
import GuildSummary from "../components/dashboard/GuildSummary";
import UpcomingEventsPreview from "../components/dashboard/UpcomingEventsPreview";
import XPChart from "../components/dashboard/XPChart";
import StatCard from "../components/ui/StatCard";
import SettingsShell from "../components/dashboard/SettingsShell";
import GuildActivityWidget from "../components/dashboard/GuildActivityWidget";
import AppResetPanel from "../components/dashboard/AppResetPanel";
import InventorySummary from "../components/dashboard/InventorySummary";
import { useApp } from "../store/AppContext";

export default function Dashboard() {
  const { user, quests, cards, guild, inventory } = useApp();

  const completedCount = quests.filter((quest) => quest.completed).length;
  const ownedCount = cards.filter((card) => card.owned).length;

  return (
    <>
      <PageBanner
        image={assetMap.arcanePen}
        title="Your dashboard"
        subtitle="Track your rank, monitor active quests, review cards, and stay synced with guild progress."
      />

      <section className="section-space pt-0">
        <div className="container-shell">
          <div className="mb-6 grid gap-4 md:grid-cols-3">
            <StatCard label="Quests Completed" value={completedCount} hint="Progress creates momentum" />
            <StatCard label="Owned Cards" value={ownedCount} hint="Expand your collection" />
            <StatCard label="Guild Level" value={guild.level} hint="Prestige rises with your guild" />
          </div>

          <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
            <ProfileSummary user={user} />
            <GuildSummary guild={guild} />
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_1fr]">
            <QuestPreview quests={quests} />
            <CardPreview cards={cards} />
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
            <XPChart />
            <UpcomingEventsPreview events={guild.upcomingEvents} />
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_1fr]">
            <GuildActivityWidget items={guild.activityFeed || []} />
            <InventorySummary inventory={inventory} />
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_1fr]">
            <SettingsShell />
            <AppResetPanel />
          </div>
        </div>
      </section>
    </>
  );
}