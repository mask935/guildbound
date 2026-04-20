import { motion } from "framer-motion";
import Badge from "../ui/Badge";

export default function CardItem({ card, onClick }) {
  return (
    <motion.button
      whileHover={{ y: -4, scale: 1.01 }}
      onClick={() => onClick(card)}
      className={`panel text-left p-5 transition ${
        card.owned ? "opacity-100" : "opacity-70"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-bold">{card.name}</h3>
        <Badge>{card.rarity}</Badge>
      </div>

      <p className="mt-4 text-sm text-white/70">{card.effect}</p>

      <div className="mt-5 text-xs uppercase tracking-[0.2em] text-white/45">
        {card.owned ? "Owned" : "Locked"}
      </div>
    </motion.button>
  );
}