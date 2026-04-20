import { mockUser } from "../data/mockUser";
import { mockQuests } from "../data/mockQuests";
import { mockCards } from "../data/mockCards";
import { mockProducts } from "../data/mockProducts";
import { mockGuild } from "../data/mockGuild";
import { getData, setData } from "./storage";

export const STORAGE_KEYS = {
  user: "guildbound_user",
  quests: "guildbound_quests",
  cards: "guildbound_cards",
  cart: "guildbound_cart",
  products: "guildbound_products",
  guild: "guildbound_guild",
  inventory: "guildbound_inventory",
};

export function seedAppData() {
  if (!getData(STORAGE_KEYS.user, null)) {
    setData(STORAGE_KEYS.user, mockUser);
  }

  if (!getData(STORAGE_KEYS.quests, null)) {
    setData(STORAGE_KEYS.quests, mockQuests);
  }

  if (!getData(STORAGE_KEYS.cards, null)) {
    setData(STORAGE_KEYS.cards, mockCards);
  }

  if (!getData(STORAGE_KEYS.products, null)) {
    setData(STORAGE_KEYS.products, mockProducts);
  }

  if (!getData(STORAGE_KEYS.cart, null)) {
    setData(STORAGE_KEYS.cart, []);
  }

  if (!getData(STORAGE_KEYS.guild, null)) {
    setData(STORAGE_KEYS.guild, mockGuild);
  }

  if (!getData(STORAGE_KEYS.inventory, null)) {
    setData(STORAGE_KEYS.inventory, []);
  }
}