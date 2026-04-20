import { useState } from "react";
import { NavLink } from "react-router-dom";
import { cn } from "../../lib/utils";
import { useApp } from "../../store/AppContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/quests", label: "Quests" },
  { to: "/cards", label: "Cards" },
  { to: "/shop", label: "Shop" },
  { to: "/cart", label: "Cart" },
  { to: "/inventory", label: "Inventory" },
  { to: "/guild", label: "Guild" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { unreadNotificationCount } = useApp();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#09090f]/75 backdrop-blur-xl">
      <div className="container-shell py-4">
        <div className="flex items-center justify-between gap-4">
          <NavLink to="/" className="text-lg font-extrabold tracking-wide text-fantasy">
            Guildbound
          </NavLink>

          <div className="flex items-center gap-3">
            <div className="hidden rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/75 md:block">
              Alerts:{" "}
              <span className="font-semibold text-amber-200">
                {unreadNotificationCount}
              </span>
            </div>

            <button
              onClick={() => setOpen((current) => !current)}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 md:hidden"
            >
              Menu
            </button>
          </div>

          <nav className="hidden items-center gap-2 md:flex md:flex-wrap md:justify-end">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition",
                    isActive
                      ? "bg-purple-500/20 text-white shadow-[0_0_20px_rgba(168,85,247,0.18)]"
                      : "text-white/70 hover:bg-white/5 hover:text-white"
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {open ? (
          <nav className="mt-4 grid gap-2 md:hidden">
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80">
              Alerts:{" "}
              <span className="font-semibold text-amber-200">
                {unreadNotificationCount}
              </span>
            </div>

            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "rounded-2xl px-4 py-3 text-sm font-medium transition",
                    isActive
                      ? "bg-purple-500/20 text-white"
                      : "bg-white/5 text-white/75 hover:bg-white/10 hover:text-white"
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        ) : null}
      </div>
    </header>
  );
}