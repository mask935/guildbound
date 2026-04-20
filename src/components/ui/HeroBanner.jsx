import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Button from "./Button";

export default function HeroBanner({ image }) {
  return (
    <section className="section-space pt-8">
      <div className="container-shell">
        <div className="panel overflow-hidden">
          <div className="relative min-h-[560px]">
            <img
              src={image}
              alt="Guildbound world"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#07070c]/95 via-[#07070c]/72 to-[#07070c]/20" />

            <div className="relative z-10 flex min-h-[560px] items-center p-8 md:p-14">
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="max-w-3xl"
              >
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-amber-300/80">
                  Fantasy Progression • Cards • Guild Prestige
                </p>

                <h1 className="page-title max-w-2xl text-5xl md:text-7xl">
                  Enter the world of{" "}
                  <span className="text-fantasy">Guildbound</span>
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-7 text-white/75 md:text-lg">
                  Build your legend through quests, collect powerful cards, manage your guild,
                  and explore a premium fantasy storefront designed like an RPG command hub.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/dashboard">
                    <Button>Start Your Journey</Button>
                  </Link>
                  <Link to="/shop">
                    <Button variant="secondary">Browse the Store</Button>
                  </Link>
                </div>

                <div className="mt-10 grid max-w-2xl gap-4 sm:grid-cols-3">
                  <div className="panel bg-black/20 p-4">
                    <p className="text-2xl font-bold">100+</p>
                    <p className="text-sm text-white/65">Future unlock paths</p>
                  </div>
                  <div className="panel bg-black/20 p-4">
                    <p className="text-2xl font-bold">4</p>
                    <p className="text-sm text-white/65">Core systems already planned</p>
                  </div>
                  <div className="panel bg-black/20 p-4">
                    <p className="text-2xl font-bold">1</p>
                    <p className="text-sm text-white/65">Guild to rule them all</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}