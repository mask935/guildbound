export function calculateGuildProgress(guild) {
  return Math.min(100, Math.round((guild.xp / guild.xpToNextLevel) * 100));
}

export function getGuildTitleByLevel(level) {
  if (level >= 15) return "Sovereigns of the Celestial Gate";
  if (level >= 12) return "Wardens of the Astral Crown";
  if (level >= 9) return "Keepers of the Arcane Threshold";
  if (level >= 6) return "Watchers of the Violet Flame";
  if (level >= 3) return "Bound of the First Sigil";
  return "Novices of the Ember Hall";
}

export function getGuildBadgeByLevel(level) {
  if (level >= 15) return "Celestial Gate Sigil";
  if (level >= 12) return "Astral Crown";
  if (level >= 9) return "Moonlit Crest";
  if (level >= 6) return "Vaultkeeper Mark";
  if (level >= 3) return "Violet Flame Seal";
  return "First Ember Token";
}

export function applyGuildXp(guild, xpGain) {
  let nextGuild = { ...guild, xp: guild.xp + xpGain };
  let leveledUp = false;

  while (nextGuild.xp >= nextGuild.xpToNextLevel) {
    nextGuild = {
      ...nextGuild,
      level: nextGuild.level + 1,
      xp: nextGuild.xp - nextGuild.xpToNextLevel,
      xpToNextLevel: Math.round(nextGuild.xpToNextLevel * 1.18),
    };
    leveledUp = true;
  }

  nextGuild.title = getGuildTitleByLevel(nextGuild.level);
  nextGuild.badge = getGuildBadgeByLevel(nextGuild.level);

  if (!nextGuild.unlockedBadges.includes(nextGuild.badge)) {
    nextGuild.unlockedBadges = [...nextGuild.unlockedBadges, nextGuild.badge];
  }

  return { nextGuild, leveledUp };
}

export function unlockAchievement(guild, achievementId) {
  return {
    ...guild,
    achievements: guild.achievements.map((achievement) =>
      achievement.id === achievementId
        ? { ...achievement, unlocked: true }
        : achievement
    ),
  };
}

export function addActivity(guild, message) {
  const entry = {
    id: crypto.randomUUID(),
    message,
    timestamp: new Date().toLocaleString(),
  };

  return {
    ...guild,
    activityFeed: [entry, ...guild.activityFeed],
  };
}

export function addNotification(guild, title, text) {
  const entry = {
    id: crypto.randomUUID(),
    title,
    text,
    read: false,
  };

  return {
    ...guild,
    notifications: [entry, ...guild.notifications],
  };
}