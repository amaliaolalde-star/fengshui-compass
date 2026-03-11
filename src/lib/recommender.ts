import { cards, mapPathIds } from '../data/cards';

export type PreferenceTone = 'gentle' | 'active';
export type WorkshopGoalId = 'sleep' | 'work' | 'calm' | 'organize' | 'receive';

// Life path -> preferred card order for the daily pulse.
const priorityMap: Record<number, string[]> = {
  1: ['clutter', 'door'],
  2: ['light', 'bed'],
  3: ['clutter', 'mirror'],
  4: ['compass', 'clutter'],
  5: ['door', 'clutter'],
  6: ['light', 'mirror'],
  7: ['clutter', 'facing-being'],
  8: ['clutter', 'desk'],
  9: ['clutter', 'mirror'],
};

// Pairings used to add a second card for active preference.
const complementMap: Record<string, string> = {
  bed: 'light',
  light: 'bed',
  door: 'clutter',
  clutter: 'door',
};

const fallbackOrder = cards.map((card) => card.id);

const getDailyPulseOrder = (lifePath?: number | null): string[] => {
  const priority = getPriorityList(lifePath);
  const rest = fallbackOrder.filter((id) => !priority.includes(id));
  return [...priority, ...rest];
};

export const getPriorityList = (lifePath?: number | null): string[] => {
  if (!lifePath) {
    return fallbackOrder;
  }
  return priorityMap[lifePath] ?? fallbackOrder;
};

export const getTopPriorityCardId = (lifePath?: number | null): string | null => {
  const list = getPriorityList(lifePath);
  return list.length > 0 ? list[0] : null;
};

type DailyPulseInput = {
  lifePath?: number | null;
  preferenceTone: PreferenceTone;
  history: string[];
};

export const getDailyPulseCards = ({
  lifePath,
  preferenceTone,
  history,
}: DailyPulseInput): string[] => {
  const recent = new Set(history.slice(0, 5));
  const ordered = getDailyPulseOrder(lifePath);
  const first = ordered.find((id) => !recent.has(id)) ?? ordered[0];
  if (!first) {
    return [];
  }

  if (preferenceTone === 'active') {
    const complement = complementMap[first];
    const second =
      (complement && !recent.has(complement) && complement !== first && complement) ||
      ordered.find((id) => id !== first && !recent.has(id)) ||
      null;

    return second ? [first, second] : [first];
  }

  return [first];
};

const workshopRoutes: Record<WorkshopGoalId, string[]> = {
  sleep: ['bed', 'light', 'clutter'],
  work: ['desk', 'door', 'light'],
  calm: ['light', 'mirror', 'clutter'],
  organize: ['clutter', 'door', 'compass'],
  receive: ['door', 'mirror'],
};

export const getWorkshopRoute = (
  goalId: WorkshopGoalId,
  lifePath?: number | null
): string[] => {
  const route = workshopRoutes[goalId] ?? [];
  const topPriority = getTopPriorityCardId(lifePath);
  if (!topPriority || !route.includes(topPriority)) {
    return route;
  }

  const reordered = [topPriority, ...route.filter((id) => id !== topPriority)];
  return reordered;
};

export const getMapPathRoute = (): string[] => mapPathIds;
