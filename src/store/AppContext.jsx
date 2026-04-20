import { createContext, useContext, useMemo } from "react";
import useLocalStorageState from "../hooks/useLocalStorageState";
import { STORAGE_KEYS } from "../lib/seed";
import { mockUser } from "../data/mockUser";
import { mockQuests } from "../data/mockQuests";
import { mockCards } from "../data/mockCards";
import { mockProducts } from "../data/mockProducts";
import { mockGuild } from "../data/mockGuild";
import { applyGuildXp, unlockAchievement, addActivity, addNotification } from "../lib/guildUtils";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useLocalStorageState(STORAGE_KEYS.user, mockUser);
  const [quests, setQuests] = useLocalStorageState(STORAGE_KEYS.quests, mockQuests);
  const [cards] = useLocalStorageState(STORAGE_KEYS.cards, mockCards);
  const [products] = useLocalStorageState(STORAGE_KEYS.products, mockProducts);
  const [cart, setCart] = useLocalStorageState(STORAGE_KEYS.cart, []);
  const [guild, setGuild] = useLocalStorageState(STORAGE_KEYS.guild, mockGuild);
  const [inventory, setInventory] = useLocalStorageState(STORAGE_KEYS.inventory, []);

  function acceptQuest(id) {
    setQuests((current) =>
      current.map((quest) =>
        quest.id === id ? { ...quest, accepted: true } : quest
      )
    );
  }

  function completeQuest(id) {
    const quest = quests.find((item) => item.id === id);
    if (!quest || quest.completed) return null;

    setQuests((current) =>
      current.map((item) =>
        item.id === id ? { ...item, completed: true } : item
      )
    );

    setUser((current) => ({
      ...current,
      xp: current.xp + quest.rewardXP,
      coins: current.coins + quest.rewardCoins,
    }));

    return quest;
  }

  function addToCart(product) {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);

      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });
  }

  function increaseCartItem(id) {
    setCart((current) =>
      current.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  function decreaseCartItem(id) {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeCartItem(id) {
    setCart((current) => current.filter((item) => item.id !== id));
  }

  function checkoutCart() {
    if (!cart.length) return [];

    const purchases = cart.map((item) => ({
      ...item,
      purchaseId: crypto.randomUUID(),
      purchasedAt: new Date().toLocaleString(),
    }));

    setInventory((current) => [...purchases, ...current]);
    setCart([]);

    return purchases;
  }

  function updateGuild(updater) {
    setGuild((current) => updater(current));
  }

  function changeGuildRSVP(eventId, nextStatus) {
    setGuild((current) => {
      let nextGuild = {
        ...current,
        upcomingEvents: current.upcomingEvents.map((event) =>
          event.id === eventId ? { ...event, rsvpStatus: nextStatus } : event
        ),
      };

      const event = current.upcomingEvents.find((item) => item.id === eventId);
      if (event) {
        nextGuild = addActivity(nextGuild, `${event.title} RSVP updated to ${nextStatus}.`);
      }

      return nextGuild;
    });
  }

  function toggleGuildReminder(eventId) {
    setGuild((current) => {
      const currentEvent = current.upcomingEvents.find((event) => event.id === eventId);

      let nextGuild = {
        ...current,
        upcomingEvents: current.upcomingEvents.map((event) =>
          event.id === eventId
            ? { ...event, reminderEnabled: !event.reminderEnabled }
            : event
        ),
      };

      if (currentEvent) {
        const nextReminderState = !currentEvent.reminderEnabled;
        nextGuild = addActivity(
          nextGuild,
          `${currentEvent.title} reminder ${nextReminderState ? "enabled" : "disabled"}.`
        );
      }

      return nextGuild;
    });
  }

  function claimGuildEventReward(eventId) {
    const targetEvent = guild.upcomingEvents.find((event) => event.id === eventId);
    if (!targetEvent || targetEvent.rewardClaimed) return { blocked: true };

    let leveledUp = false;
    let nextLevel = guild.level;

    setGuild((current) => {
      let nextGuild = {
        ...current,
        upcomingEvents: current.upcomingEvents.map((event) =>
          event.id === eventId ? { ...event, rewardClaimed: true } : event
        ),
      };

      const result = applyGuildXp(nextGuild, 120);
      nextGuild = result.nextGuild;
      leveledUp = result.leveledUp;
      nextLevel = nextGuild.level;

      nextGuild = addActivity(nextGuild, `Guild earned 120 XP from ${targetEvent.title}.`);
      nextGuild = addNotification(
        nextGuild,
        "Event Reward Claimed",
        `${targetEvent.title} granted 120 guild XP.`
      );

      if (targetEvent.type === "raid") {
        nextGuild = unlockAchievement(nextGuild, "a2");
      }

      return nextGuild;
    });

    return { blocked: false, leveledUp, nextLevel, event: targetEvent };
  }

  function recordTreasuryEntry(entry) {
    let leveledUp = false;
    let nextLevel = guild.level;

    setGuild((current) => {
      const updatedTreasury = { ...current.treasurySummary };

      if (entry.category === "coins") {
        updatedTreasury.coins += entry.type === "deposit" ? entry.quantity : -entry.quantity;
      }

      if (entry.category === "materials") {
        updatedTreasury.materials += entry.type === "deposit" ? entry.quantity : -entry.quantity;
      }

      if (entry.category === "relics") {
        updatedTreasury.relics += entry.type === "deposit" ? entry.quantity : -entry.quantity;
      }

      updatedTreasury.coins = Math.max(0, updatedTreasury.coins);
      updatedTreasury.materials = Math.max(0, updatedTreasury.materials);
      updatedTreasury.relics = Math.max(0, updatedTreasury.relics);

      const logEntry = {
        ...entry,
        id: crypto.randomUUID(),
        timestamp: new Date().toLocaleString(),
      };

      const xpReward = entry.type === "deposit" ? 90 : 40;

      let nextGuild = {
        ...current,
        treasurySummary: updatedTreasury,
        treasuryLog: [logEntry, ...current.treasuryLog],
      };

      const result = applyGuildXp(nextGuild, xpReward);
      nextGuild = result.nextGuild;
      leveledUp = result.leveledUp;
      nextLevel = nextGuild.level;

      nextGuild = addActivity(
        nextGuild,
        `${entry.memberName} recorded a ${entry.type} for ${entry.itemName}.`
      );

      nextGuild = addNotification(
        nextGuild,
        "Treasury Updated",
        `${entry.itemName} was recorded in the treasury.`
      );

      nextGuild = unlockAchievement(nextGuild, "a1");

      if (updatedTreasury.coins >= 13000) {
        nextGuild = unlockAchievement(nextGuild, "a4");
      }

      return nextGuild;
    });

    return { leveledUp, nextLevel };
  }

  function createGuildEvent(form) {
    setGuild((current) => {
      const newEvent = {
        id: crypto.randomUUID(),
        ...form,
        rsvpStatus: "none",
        reminderEnabled: false,
        rewardClaimed: false,
      };

      let nextGuild = {
        ...current,
        upcomingEvents: [...current.upcomingEvents, newEvent].sort((a, b) =>
          `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)
        ),
      };

      nextGuild = addActivity(nextGuild, `New guild event created: ${newEvent.title}.`);
      nextGuild = addNotification(
        nextGuild,
        "New Event Scheduled",
        `${newEvent.title} has been added to the guild calendar.`
      );
      nextGuild = unlockAchievement(nextGuild, "a3");

      return nextGuild;
    });
  }

  function markNotificationRead(notificationId) {
    setGuild((current) => ({
      ...current,
      notifications: current.notifications.map((notification) =>
        notification.id === notificationId
          ? { ...notification, read: true }
          : notification
      ),
    }));
  }

  const unreadNotificationCount = guild.notifications?.filter((n) => !n.read).length ?? 0;

  const value = useMemo(
    () => ({
      user,
      quests,
      cards,
      products,
      cart,
      guild,
      inventory,
      unreadNotificationCount,
      acceptQuest,
      completeQuest,
      addToCart,
      increaseCartItem,
      decreaseCartItem,
      removeCartItem,
      checkoutCart,
      changeGuildRSVP,
      toggleGuildReminder,
      claimGuildEventReward,
      recordTreasuryEntry,
      createGuildEvent,
      markNotificationRead,
      updateGuild,
    }),
    [user, quests, cards, products, cart, guild, inventory, unreadNotificationCount]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }

  return context;
}