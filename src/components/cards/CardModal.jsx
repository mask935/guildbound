import { motion, AnimatePresence } from "framer-motion";
import Button from "../ui/Button";
import Badge from "../ui/Badge";

export default function CardModal({ card, onClose }) {
  return (
    <AnimatePresence>
      {card ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="panel w-full max-w-xl p-6 md:p-8"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">
                  Arcane Card
                </p>
                <h2 className="mt-2 text-3xl font-bold">{card.name}</h2>
              </div>
              <Badge>{card.rarity}</Badge>
            </div>

            <p className="mt-6 text-white/75">{card.effect}</p>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/65">
              Status: <span className="font-semibold text-white">{card.owned ? "Owned" : "Locked"}</span>
            </div>

            <div className="mt-6">
              <Button variant="secondary" onClick={onClose}>
                Close
              </Button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}