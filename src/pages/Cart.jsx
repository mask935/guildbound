import { useState } from "react";
import PageBanner from "../components/ui/PageBanner";
import { assetMap } from "../data/assets";
import Button from "../components/ui/Button";
import { formatPrice } from "../lib/utils";
import EmptyState from "../components/ui/EmptyState";
import { useToast } from "../components/ui/ToastContext";
import { useApp } from "../store/AppContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const {
    cart,
    increaseCartItem,
    decreaseCartItem,
    removeCartItem,
    checkoutCart,
  } = useApp();

  const [success, setSuccess] = useState(false);
  const [purchaseCount, setPurchaseCount] = useState(0);
  const { showToast } = useToast();

  function handleRemove(id) {
    removeCartItem(id);
    showToast("Item removed from cart.", "warning");
  }

  function handleCheckout() {
    if (!cart.length) return;

    const purchases = checkoutCart();
    setPurchaseCount(purchases.length);
    setSuccess(true);
    showToast("Checkout complete. Items moved to inventory.", "success");
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <PageBanner
        image={assetMap.crystalPendant}
        title="Your cart"
        subtitle="Review your selected relics, apparel, and fantasy items before completing checkout."
      />

      <section className="section-space pt-0">
        <div className="container-shell">
          {success ? (
            <div className="mb-6 panel glow-purple p-8">
              <h2 className="text-3xl font-bold">Checkout complete</h2>
              <p className="mt-4 text-white/70">
                {purchaseCount} purchased item entries were added to your inventory.
              </p>
              <div className="mt-6">
                <Link to="/inventory">
                  <Button>Open Inventory</Button>
                </Link>
              </div>
            </div>
          ) : null}

          <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-4">
              {cart.length ? (
                cart.map((item) => (
                  <div key={item.id} className="panel p-5">
                    <div className="flex flex-col gap-4 md:flex-row">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-36 w-full rounded-2xl object-cover md:w-40"
                      />

                      <div className="flex-1">
                        <p className="text-sm text-white/55">{item.category}</p>
                        <h3 className="mt-1 text-xl font-bold">{item.name}</h3>
                        <p className="mt-3 text-amber-200">{formatPrice(item.price)}</p>

                        <div className="mt-4 flex flex-wrap items-center gap-3">
                          <Button variant="secondary" onClick={() => decreaseCartItem(item.id)}>
                            -
                          </Button>
                          <span className="min-w-8 text-center font-semibold">{item.quantity}</span>
                          <Button variant="secondary" onClick={() => increaseCartItem(item.id)}>
                            +
                          </Button>
                          <Button variant="ghost" onClick={() => handleRemove(item.id)}>
                            Remove
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <EmptyState
                  title="Your cart is empty"
                  text="Visit the shop and add some fantasy items to continue."
                />
              )}
            </div>

            <div className="panel h-fit p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">Summary</p>
              <h3 className="mt-2 text-2xl font-bold">Order total</h3>

              <div className="mt-6 flex items-center justify-between text-white/75">
                <span>Items</span>
                <span>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
              </div>

              <div className="mt-3 flex items-center justify-between text-white/75">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>

              <div className="mt-3 flex items-center justify-between text-white/75">
                <span>Shipping</span>
                <span>{cart.length ? formatPrice(60) : formatPrice(0)}</span>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <div className="flex items-center justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>{formatPrice(subtotal + (cart.length ? 60 : 0))}</span>
                </div>
              </div>

              <div className="mt-6">
                <Button className="w-full" onClick={handleCheckout}>
                  Mock Checkout
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}