/**
 * CRY WITHIN — Horror Tips Constants
 * Atmospheric horror tips displayed during loading screen
 */

// =============================================================================
// Horror Tips (Loading Screen)
// =============================================================================

export const HORROR_TIPS: string[] = [
  "They can hear your heartbeat. Stay calm.",
  "The darkness is not empty. Something breathes within it.",
  "Do not look directly at the mirrors. They show what you are.",
  "If you hear crying, do not follow the sound.",
  "The lights flicker for a reason. Pay attention.",
  "Some doors were meant to stay closed forever.",
  "You are not alone. You have never been alone.",
  "The monsters outside are nothing compared to what hides within.",
  "Every sound you make is a prayer to something ancient.",
  "The ones who screamed first were the lucky ones.",
  "Sanity is just a story we tell ourselves to sleep.",
  "The map lies. Trust your instincts, not the path.",
  "Something is watching you read this.",
  "There are things older than fear. You will meet them.",
  "Your shadow moves on its own when you are not looking.",
  "The silence is the loudest warning you will ever hear.",
  "Do not trust the voices. Even the ones that sound like yours.",
  "Every door you open is a door you can never close again.",
  "The ritual was completed long before you arrived.",
  "You chose this. Remember that when the screaming starts.",
  "The house remembers everyone who has ever cried within it.",
  "Some wounds are not physical. Those are the ones that never heal.",
  "Fear is the only language the darkness truly understands.",
  "The ending was written before you took your first step.",
  "Looking away will not make it disappear.",
] as const;

// =============================================================================
// Loading Screen Messages
// =============================================================================

export const LOADING_MESSAGES = [
  "Initializing darkness...",
  "Loading nightmares...",
  "Awakening the void...",
  "Summoning horrors...",
  "Calibrating fear...",
  "Preparing your descent...",
  "The shadows stir...",
  "Something waits for you...",
] as const;

// =============================================================================
// Helper
// =============================================================================

/**
 * Returns a random horror tip from the list
 */
export function getRandomHorrorTip(): string {
  const index = Math.floor(Math.random() * HORROR_TIPS.length);
  return HORROR_TIPS[index];
}

/**
 * Returns a random loading message
 */
export function getRandomLoadingMessage(): string {
  const index = Math.floor(Math.random() * LOADING_MESSAGES.length);
  return LOADING_MESSAGES[index];
}
