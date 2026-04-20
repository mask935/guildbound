import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SectionHeader from "./SectionHeader";
import Badge from "./Badge";
import Button from "./Button";
import { formatPrice } from "../../lib/utils";

export default function FeaturedProducts({ products = [] }) {
  const featured = products.slice(0, 4);

  return (
    <section className="section-space">
      <div className="container-shell">
        <SectionHeader
          eyebrow="Shop Spotlight"
          title="Artifacts, apparel, and dragon-marked relics"
          subtitle="Use your visuals as real fantasy commerce assets inside the Guildbound world."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featured.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="panel overflow-hidden"
            >
              <div className="relative h-64">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute left-4 top-4">
                  <Badge>{product.tag || "Featured"}</Badge>
                </div>
              </div>

              <div className="p-5">
                <p className="text-sm text-white/55">{product.category}</p>
                <h3 className="mt-1 text-lg font-bold">{product.name}</h3>
                <p className="mt-3 text-sm text-white/70">
                  Rating: {product.rating?.toFixed(1) ?? "4.8"} / 5
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-semibold text-amber-200">
                    {formatPrice(product.price)}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8">
          <Link to="/shop">
            <Button variant="secondary">Open the Store</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}