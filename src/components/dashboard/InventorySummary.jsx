import { Link } from "react-router-dom";
import Button from "../ui/Button";
import EmptyState from "../ui/EmptyState";

export default function InventorySummary({ inventory = [] }) {
  if (!inventory.length) {
    return (
      <div className="panel p-0">
        <div className="p-6">
          <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">Inventory</p>
          <h3 className="mt-2 text-xl font-bold">Owned items</h3>
        </div>
        <div className="px-6 pb-6">
          <EmptyState
            title="No purchases yet"
            text="Complete a mock checkout to start filling your inventory."
          />
        </div>
      </div>
    );
  }

  return (
    <div className="panel p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">Inventory</p>
          <h3 className="mt-2 text-xl font-bold">Recently acquired</h3>
        </div>

        <Link to="/inventory">
          <Button variant="ghost" className="px-0 py-0">
            Open inventory
          </Button>
        </Link>
      </div>

      <div className="mt-5 space-y-3">
        {inventory.slice(0, 3).map((item) => (
          <div key={item.purchaseId} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-4">
              <img
                src={item.image}
                alt={item.name}
                className="h-16 w-16 rounded-xl object-cover"
              />
              <div>
                <h4 className="font-semibold">{item.name}</h4>
                <p className="mt-1 text-sm text-white/60">
                  Qty: {item.quantity} • {item.category}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}