import { INITIAL_DONATIONS, INITIAL_NEEDS } from '../data/initialData';
import { CommunityNeedEntry, DonationEntry } from '../types';

const DONATIONS_STORAGE_KEY = 'flashsupporter_donations_v1';
const NEEDS_STORAGE_KEY = 'flashsupporter_needs_v1';

export function loadDonations(): DonationEntry[] {
  try {
    const raw = localStorage.getItem(DONATIONS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(DONATIONS_STORAGE_KEY, JSON.stringify(INITIAL_DONATIONS));
      return INITIAL_DONATIONS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_DONATIONS;
  } catch {
    return INITIAL_DONATIONS;
  }
}

export function saveDonations(entries: DonationEntry[]): void {
  try {
    localStorage.setItem(DONATIONS_STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function loadNeeds(): CommunityNeedEntry[] {
  try {
    const raw = localStorage.getItem(NEEDS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(NEEDS_STORAGE_KEY, JSON.stringify(INITIAL_NEEDS));
      return INITIAL_NEEDS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_NEEDS;
  } catch {
    return INITIAL_NEEDS;
  }
}

export function saveNeeds(entries: CommunityNeedEntry[]): void {
  try {
    localStorage.setItem(NEEDS_STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function resetDemoData(): {
  donations: DonationEntry[];
  needs: CommunityNeedEntry[];
} {
  saveDonations(INITIAL_DONATIONS);
  saveNeeds(INITIAL_NEEDS);
  return {
    donations: INITIAL_DONATIONS,
    needs: INITIAL_NEEDS,
  };
}
