import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import PageShell from "./components/layout/PageShell";
import { seedAppData } from "./lib/seed";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Quests from "./pages/Quests";
import Cards from "./pages/Cards";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import Inventory from "./pages/Inventory";
import Guild from "./pages/Guild";
import NotFound from "./pages/NotFound";

export default function App() {
  useEffect(() => {
    seedAppData();
  }, []);

  return (
    <PageShell>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/quests" element={<Quests />} />
        <Route path="/cards" element={<Cards />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/guild" element={<Guild />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </PageShell>
  );
}