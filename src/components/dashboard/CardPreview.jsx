import { Link } from "react-router-dom";
import Button from "../ui/Button";
import Badge from "../ui/Badge";

export default function CardPreview({ cards = [] }) {
  const owned = cards.filter((card) => card.owned).slice(0, 4);

  return (
    <div className="panel p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">Collection</p>
          <h3 className="mt-2 text-xl font-bold">Owned cards</h3>
        </div>
        <Link to="/cards">
          <Button variant="ghost" className="px-0 py-0">Open collection</Button>
        </Link>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {owned.map((card) => (
          <div key={card.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-semibold">{card.name}</h4>
              <Badge>{card.rarity}</Badge>
            </div>
            <p className="mt-3 text-sm text-white/65">{card.effect}</p>
          </div>
        ))}
      </div>
    </div>
  );
}