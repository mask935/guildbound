import { useMemo, useState } from "react";
import PageBanner from "../components/ui/PageBanner";
import { assetMap } from "../data/assets";
import { STORAGE_KEYS } from "../lib/seed";
import { mockCards } from "../data/mockCards";
import useLocalStorageState from "../hooks/useLocalStorageState";
import CardItem from "../components/cards/CardItem";
import CardModal from "../components/cards/CardModal";
import Button from "../components/ui/Button";
import FeaturedCardShowcase from "../components/cards/FeaturedCardShowcase";

const filters = ["All", "Common", "Rare", "Epic", "Legendary"];

export default function Cards() {
  const [cards] = useLocalStorageState(STORAGE_KEYS.cards, mockCards);
  const [selectedCard, setSelectedCard] = useState(null);
  const [filter, setFilter] = useState("All");

  const featuredCard =
    cards.find((card) => card.rarity === "Legendary") || cards[0] || null;

  const filteredCards = useMemo(() => {
    if (filter === "All") return cards;
    return cards.filter((card) => card.rarity === filter);
  }, [cards, filter]);

  return (
    <>
      <PageBanner
        image={assetMap.summonPack}
        title="Card collection"
        subtitle="Browse your arcane collection, sort by rarity, and inspect the effects of every discovered card."
      />

      <section className="section-space pt-0">
        <div className="container-shell">
          <FeaturedCardShowcase card={featuredCard} />

          <div className="mt-8 panel overflow-hidden">
            <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
              <img
                src={assetMap.cardSpread}
                alt="Card spread"
                className="h-full min-h-[280px] w-full object-cover"
              />
              <div className="p-6 md:p-8">
                <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">Collection System</p>
                <h2 className="mt-2 text-3xl font-bold">Your deck of possibility</h2>
                <p className="mt-4 text-white/70">
                  V1 includes collection browsing and card detail inspection. Animated pack openings
                  and deeper progression mechanics can slot in later.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {filters.map((filterOption) => (
                    <Button
                      key={filterOption}
                      variant={filter === filterOption ? "primary" : "secondary"}
                      onClick={() => setFilter(filterOption)}
                    >
                      {filterOption}
                    </Button>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl border border-dashed border-white/10 bg-white/5 p-4 text-sm text-white/60">
                  Pack Opening Coming Soon
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredCards.map((card) => (
              <CardItem key={card.id} card={card} onClick={setSelectedCard} />
            ))}
          </div>
        </div>
      </section>

      <CardModal card={selectedCard} onClose={() => setSelectedCard(null)} />
    </>
  );
}