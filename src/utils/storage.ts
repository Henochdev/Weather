import type { LocationData } from '../types/weather';

export interface FavoriteLocation extends LocationData {
  id: string;
  addedAt: number;
}

const FAVORITES_KEY = 'weather_favorites';
const HISTORY_KEY = 'weather_history';

export function getFavorites(): FavoriteLocation[] {
  const data = localStorage.getItem(FAVORITES_KEY);
  return data ? JSON.parse(data) : [];
}

export function addFavorite(location: LocationData): FavoriteLocation {
  const favorites = getFavorites();
  const id = `${location.latitude}_${location.longitude}`;
  
  if (favorites.some(f => f.id === id)) {
    return favorites.find(f => f.id === id)!;
  }
  
  const favorite: FavoriteLocation = {
    ...location,
    id,
    addedAt: Date.now(),
  };
  
  favorites.push(favorite);
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  return favorite;
}

export function removeFavorite(id: string): void {
  const favorites = getFavorites();
  const filtered = favorites.filter(f => f.id !== id);
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(filtered));
}

export function isFavorite(location: LocationData): boolean {
  const id = `${location.latitude}_${location.longitude}`;
  return getFavorites().some(f => f.id === id);
}

export function getHistory(): LocationData[] {
  const data = localStorage.getItem(HISTORY_KEY);
  return data ? JSON.parse(data) : [];
}

export function addToHistory(location: LocationData): void {
  const history = getHistory();
  const filtered = history.filter(
    h => !(h.latitude === location.latitude && h.longitude === location.longitude)
  );
  
  filtered.unshift(location);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(filtered.slice(0, 5)));
}

export function clearHistory(): void {
  localStorage.removeItem(HISTORY_KEY);
}
