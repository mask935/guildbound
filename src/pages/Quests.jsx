import PageBanner from "../components/ui/PageBanner";
import { assetMap } from "../data/assets";
import QuestCard from "../components/quests/QuestCard";
import { useToast } from "../components/ui/ToastContext";
import { useApp } from "../store/AppContext";

export default function Quests() {
  const { quests, user, acceptQuest, completeQuest } = useApp();
  const { showToast } = useToast();

  function handleAcceptQuest(id) {
    acceptQuest(id);
    showToast("Quest accepted.", "success");
  }

  function handleCompleteQuest(id) {
    const quest = completeQuest(id);
    if (!quest) return;

    showToast(
      `Quest completed. +${quest.rewardXP} XP and +${quest.rewardCoins} coins.`,
      "success"
    );
  }

  const grouped = {
    daily: quests.filter((quest) => quest.type === "daily"),
    weekly: quests.filter((quest) => quest.type === "weekly"),
    special: quests.filter((quest) => quest.type === "special"),
    guild: quests.filter((quest) => quest.type === "guild"),
  };

  return (
    <>
      <PageBanner
        image={assetMap.worldMap}
        title="Quest board"
        subtitle="Accept missions, complete objectives, and build your progression path through Guildbound."
      />

      <section className="section-space pt-0">
        <div className="container-shell">
          <div className="mb-6 grid gap-4 md:grid-cols-3">
            <div className="panel p-5">
              <p className="text-sm text-white/60">Current XP</p>
              <p className="mt-1 text-2xl font-bold">{user.xp}</p>
            </div>
            <div className="panel p-5">
              <p className="text-sm text-white/60">Coins</p>
              <p className="mt-1 text-2xl font-bold">{user.coins}</p>
            </div>
            <div className="panel p-5">
              <p className="text-sm text-white/60">Completed Quests</p>
              <p className="mt-1 text-2xl font-bold">
                {quests.filter((quest) => quest.completed).length}
              </p>
            </div>
          </div>

          {Object.entries(grouped).map(([groupName, groupQuests]) => (
            <div key={groupName} className="mb-10">
              <div className="mb-5">
                <h2 className="text-2xl font-bold capitalize">{groupName} Quests</h2>
                <p className="mt-2 text-white/65">
                  {groupName === "daily" && "Small wins that keep your journey moving."}
                  {groupName === "weekly" && "Bigger challenges with stronger rewards."}
                  {groupName === "special" && "Rare opportunities across the realm."}
                  {groupName === "guild" && "Shared goals tied to your guild’s future."}
                </p>
              </div>

              <div className="grid gap-5 lg:grid-cols-2">
                {groupQuests.map((quest) => (
                  <QuestCard
                    key={quest.id}
                    quest={quest}
                    onAccept={handleAcceptQuest}
                    onComplete={handleCompleteQuest}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}