import { motion } from "framer-motion";
import Button from "../ui/Button";
import Badge from "../ui/Badge";
import { formatPrice } from "../../lib/utils";

export default function ProductCard({ product, onAddToCart }) {
  return (
    <motion.div whileHover={{ y: -4 }} className="panel overflow-hidden">
      <div className="relative h-72">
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
        <h3 className="mt-1 text-xl font-bold">{product.name}</h3>
        <p className="mt-2 text-sm text-white/70">Rating: {product.rating?.toFixed(1) ?? "4.8"} / 5</p>

        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="font-semibold text-amber-200">{formatPrice(product.price)}</span>
          <Button onClick={() => onAddToCart(product)}>Add to Cart</Button>
        </div>
      </div>
    </motion.div>
  );
}