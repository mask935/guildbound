import Badge from "../ui/Badge";

export default function FeaturedCardShowcase({ card }) {
  if (!card) return null;

  return (
    <div className="panel overflow-hidden">
      <div className="grid gap-0 lg:grid-cols-[1fr_1fr]">
        <div className="p-6 md:p-8">
          <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">Featured Card</p>
          <h2 className="mt-2 text-3xl font-bold">{card.name}</h2>
          <div className="mt-4">
            <Badge>{card.rarity}</Badge>
          </div>
          <p className="mt-5 text-white/70">{card.effect}</p>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/65">
            This showcase area is ready for future 3D card rotation and prismatic shine effects.
          </div>
        </div>

        <div className="flex min-h-[280px] items-center justify-center bg-gradient-to-br from-purple-500/10 via-transparent to-amber-300/10 p-8">
          <div className="w-full max-w-sm rounded-[2rem] border border-purple-400/25 bg-[#100f19] p-6 shadow-[0_0_40px_rgba(168,85,247,0.18)]">
            <p className="text-xs uppercase tracking-[0.2em] text-white/45">Guildbound</p>
            <h3 className="mt-3 text-2xl font-bold">{card.name}</h3>
            <p className="mt-4 text-sm text-white/70">{card.effect}</p>

            <div className="mt-10 flex items-center justify-between">
              <span className="text-sm text-white/50">Rarity</span>
              <span className="font-semibold text-amber-200">{card.rarity}</span>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <span className="text-sm text-white/50">Status</span>
              <span className="font-semibold text-white">{card.owned ? "Owned" : "Locked"}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}