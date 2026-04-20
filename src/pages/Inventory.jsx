import PageBanner from "../components/ui/PageBanner";
import { assetMap } from "../data/assets";
import EmptyState from "../components/ui/EmptyState";
import { formatPrice } from "../lib/utils";
import { useApp } from "../store/AppContext";

export default function Inventory() {
  const { inventory } = useApp();

  return (
    <>
      <PageBanner
        image={assetMap.dragonShirt}
        title="Owned items"
        subtitle="Review the fantasy items you have acquired through the Guildbound store."
      />

      <section className="section-space pt-0">
        <div className="container-shell">
          {inventory.length ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {inventory.map((item) => (
                <div key={item.purchaseId} className="panel overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-64 w-full object-cover"
                  />

                  <div className="p-5">
                    <p className="text-sm text-white/55">{item.category}</p>
                    <h3 className="mt-1 text-xl font-bold">{item.name}</h3>
                    <p className="mt-3 text-white/70">
                      Purchased quantity: <span className="font-semibold text-white">{item.quantity}</span>
                    </p>
                    <p className="mt-2 text-amber-200">{formatPrice(item.price)}</p>
                    <p className="mt-3 text-sm text-white/50">
                      Purchased at: {item.purchasedAt}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="No owned items yet"
              text="Complete a mock checkout in the cart to move purchased items into your inventory."
            />
          )}
        </div>
      </section>
    </>
  );
}