import { useMemo, useState } from "react";
import PageBanner from "../components/ui/PageBanner";
import { assetMap } from "../data/assets";
import ProductCard from "../components/shop/ProductCard";
import Button from "../components/ui/Button";
import { useToast } from "../components/ui/ToastContext";
import FlashSaleBanner from "../components/shop/FlashSaleBanner";
import { useApp } from "../store/AppContext";

const categories = ["All", "Apparel", "Accessories", "Artifacts", "Game Gear", "Cards"];

export default function Shop() {
  const { products, cart, addToCart } = useApp();
  const [category, setCategory] = useState("All");
  const { showToast } = useToast();

  const filteredProducts = useMemo(() => {
    if (category === "All") return products;
    return products.filter((product) => product.category === category);
  }, [products, category]);

  function handleAddToCart(product) {
    addToCart(product);
    showToast(`${product.name} added to cart.`, "success");
  }

  return (
    <>
      <PageBanner
        image={assetMap.dragonTome}
        title="Guildbound store"
        subtitle="Browse fantasy apparel, relics, tabletop gear, and collectible-themed products designed for your world."
      />

      <section className="section-space pt-0">
        <div className="container-shell">
          <FlashSaleBanner />

          <div className="mt-6 mb-6 flex flex-wrap gap-3">
            {categories.map((item) => (
              <Button
                key={item}
                variant={category === item ? "primary" : "secondary"}
                onClick={() => setCategory(item)}
              >
                {item}
              </Button>
            ))}
          </div>

          <div className="mb-6 panel p-5">
            <p className="text-sm text-white/60">Cart Items</p>
            <p className="mt-1 text-2xl font-bold">
              {cart.reduce((sum, item) => sum + item.quantity, 0)}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}