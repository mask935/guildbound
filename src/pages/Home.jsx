import HeroBanner from "../components/ui/HeroBanner";
import FeatureGrid from "../components/ui/FeatureGrid";
import FeaturedProducts from "../components/ui/FeaturedProducts";
import CallToAction from "../components/ui/CallToAction";
import SectionHeader from "../components/ui/SectionHeader";
import { assetMap } from "../data/assets";
import { mockProducts } from "../data/mockProducts";
import Badge from "../components/ui/Badge";

export default function Home() {
  return (
    <>
      <HeroBanner image={assetMap.floatingKingdom} />

      <FeatureGrid />

      <section className="section-space pt-0">
        <div className="container-shell">
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
            <div className="panel overflow-hidden">
              <div className="grid h-full md:grid-cols-[0.95fr_1.05fr]">
                <div className="p-6 md:p-8">
                  <SectionHeader
                    eyebrow="Chronicles"
                    title="Lore carved in crystal and ink"
                    subtitle="Guildbound is not just a shop or dashboard. It is the beginning of a world."
                  />
                  <p className="text-white/70">
                    Use quests, cards, and guild progression to create a living fantasy identity
                    for players, collectors, and community members.
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <Badge>Fantasy Commerce</Badge>
                    <Badge>Quest Progression</Badge>
                    <Badge>Guild Systems</Badge>
                  </div>
                </div>

                <img
                  src={assetMap.arcanePen}
                  alt="Arcane pen"
                  className="h-full min-h-[260px] w-full object-cover"
                />
              </div>
            </div>

            <div className="panel overflow-hidden">
              <div className="grid h-full md:grid-cols-[1fr_1fr]">
                <img
                  src={assetMap.cardSpread}
                  alt="Card spread"
                  className="h-full min-h-[260px] w-full object-cover"
                />
                <div className="p-6 md:p-8">
                  <SectionHeader
                    eyebrow="Card System"
                    title="Collect power, not just cosmetics"
                    subtitle="Each card is a building block for future progression systems."
                  />
                  <p className="text-white/70">
                    Start with rarity-based collection and expand later into pack openings,
                    achievements, and guild-wide strategic bonuses.
                  </p>

                  <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/65">
                    Future-ready for animated reveals, prismatic rarity states, and progression bonuses.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="container-shell">
          <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="panel overflow-hidden">
              <img
                src={assetMap.worldMap}
                alt="World map"
                className="h-[420px] w-full object-cover"
              />
            </div>

            <div className="panel p-6 md:p-8">
              <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">Worldbuilding</p>
              <h2 className="mt-2 text-3xl font-bold">Map the path of your guild</h2>
              <p className="mt-4 text-white/70">
                Build raids, social events, treasury goals, and card-driven progression inside a single fantasy ecosystem.
              </p>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="font-semibold">Quest Loops</p>
                  <p className="mt-2 text-sm text-white/60">Daily, weekly, special, and guild mission structure.</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="font-semibold">Guild Identity</p>
                  <p className="mt-2 text-sm text-white/60">Badges, achievements, calendar systems, and activity history.</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="font-semibold">Store Conversion</p>
                  <p className="mt-2 text-sm text-white/60">Merch, artifacts, flash sales, and inventory ownership loops.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FeaturedProducts products={mockProducts} />

      <CallToAction />
    </>
  );
}