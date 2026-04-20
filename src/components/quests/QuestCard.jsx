import { motion } from "framer-motion";
import Button from "../ui/Button";
import Badge from "../ui/Badge";

export default function QuestCard({
  quest,
  onAccept,
  onComplete,
}) {
  const isCompleted = quest.completed;
  const isAccepted = quest.accepted;

  return (
    <motion.div
      layout
      whileHover={{ y: -4 }}
      className="panel p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.15em] text-amber-300/80">
            {quest.type}
          </p>
          <h3 className="mt-2 text-xl font-bold">{quest.title}</h3>
        </div>

        {isCompleted ? <Badge>Completed</Badge> : isAccepted ? <Badge>Accepted</Badge> : null}
      </div>

      <p className="mt-3 text-white/70">{quest.description}</p>

      <div className="mt-4 flex flex-wrap gap-2 text-sm text-white/65">
        <span className="rounded-full bg-white/5 px-3 py-1">+{quest.rewardXP} XP</span>
        <span className="rounded-full bg-white/5 px-3 py-1">+{quest.rewardCoins} Coins</span>
      </div>

      <div className="mt-5 flex gap-3">
        {!isAccepted && !isCompleted ? (
          <Button onClick={() => onAccept(quest.id)}>Accept Quest</Button>
        ) : null}

        {isAccepted && !isCompleted ? (
          <Button variant="secondary" onClick={() => onComplete(quest.id)}>
            Complete Quest
          </Button>
        ) : null}

        {isCompleted ? (
          <Button variant="ghost" disabled className="cursor-not-allowed opacity-60">
            Reward Claimed
          </Button>
        ) : null}
      </div>
    </motion.div>
  );
}