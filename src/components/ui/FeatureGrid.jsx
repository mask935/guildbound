import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const features = [
  {
    title: "Quest-Driven Progression",
    text: "Complete daily, weekly, special, and guild quests to grow stronger and richer.",
  },
  {
    title: "Collectible Arcane Cards",
    text: "Build a fantasy collection with rarities, perks, and future pack-opening potential.",
  },
  {
    title: "Guild Management",
    text: "Prepare for raids, monitor treasury systems, and track guild-level prestige.",
  },
  {
    title: "Fantasy Commerce",
    text: "Shop premium-themed gear, relics, and accessories inside a polished RPG storefront.",
  },
];

export default function FeatureGrid() {
  return (
    <section className="section-space">
      <div className="container-shell">
        <SectionHeader
          eyebrow="Core Systems"
          title="Built like a fantasy command center"
          subtitle="Guildbound is designed to blend product conversion with player retention through clear progression loops."
        />

        <div className="grid-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="panel p-6"
            >
              <h3 className="text-xl font-bold">{feature.title}</h3>
              <p className="mt-3 text-white/70">{feature.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}