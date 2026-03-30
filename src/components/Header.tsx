import { useState } from 'react';
import { searchLocation, getLocationByCoords } from '../utils/weatherApi';
import { getFavorites, addToHistory, addFavorite, removeFavorite, isFavorite } from '../utils/storage';
import type { LocationData } from '../types/weather';
import type { FavoriteLocation } from '../utils/storage';
import './Header.css';

interface HeaderProps {
  onLocationSelect: (location: LocationData) => void;
}

export function Header({ onLocationSelect }: HeaderProps) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<LocationData[]>([]);
  const [favorites, setFavorites] = useState<FavoriteLocation[]>(getFavorites());
  const [loading, setLoading] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);

  const handleSearch = async (value: string) => {
    setQuery(value);
    setShowFavorites(false);
    if (value.length > 2) {
      setLoading(true);
      try {
        const results = await searchLocation(value);
        setSuggestions(results);
      } catch (error) {
        console.error('Search error:', error);
      }
      setLoading(false);
    } else {
      setSuggestions([]);
    }
  };

  const handleSelectLocation = (location: LocationData) => {
    setQuery('');
    setSuggestions([]);
    setShowFavorites(false);
    addToHistory(location);
    onLocationSelect(location);
  };

  const handleToggleFavorite = (location: LocationData) => {
    if (isFavorite(location)) {
      const id = `${location.latitude}_${location.longitude}`;
      removeFavorite(id);
      setFavorites(getFavorites());
    } else {
      addFavorite(location);
      setFavorites(getFavorites());
    }
  };

  const handleGeolocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const location = await getLocationByCoords(latitude, longitude);
            handleSelectLocation(location);
          } catch (error) {
            console.error('Geolocation error:', error);
          }
        },
        (error) => console.error('Geolocation error:', error)
      );
    }
  };

  return (
    <header className="header">
      <h1>Погода</h1>
      <div className="search-container">
        <input
          type="text"
          placeholder="Поиск города..."
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={() => !query && setShowFavorites(true)}
          className="search-input"
        />
        <button onClick={handleGeolocation} className="geo-btn" title="Моё местоположение">
          📍
        </button>
        {loading && <div className="loader">⏳</div>}
        {(suggestions.length > 0 || showFavorites) && (
          <ul className="suggestions">
            {showFavorites && favorites.length > 0 && (
              <>
                <li className="section-title">⭐ Избранные</li>
                {favorites.map((loc) => (
                  <li key={loc.id} className="suggestion-item">
                    <span onClick={() => handleSelectLocation(loc)}>
                      {loc.name}, {loc.country}
                    </span>
                    <button
                      className="favorite-btn active"
                      onClick={() => handleToggleFavorite(loc)}
                      title="Удалить из избранного"
                    >
                      ★
                    </button>
                  </li>
                ))}
              </>
            )}
            {suggestions.map((loc, i) => (
              <li key={i} className="suggestion-item">
                <span onClick={() => handleSelectLocation(loc)}>
                  {loc.name}, {loc.country}
                </span>
                <button
                  className={`favorite-btn ${isFavorite(loc) ? 'active' : ''}`}
                  onClick={() => handleToggleFavorite(loc)}
                  title={isFavorite(loc) ? 'Удалить из избранного' : 'Добавить в избранное'}
                >
                  {isFavorite(loc) ? '★' : '☆'}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </header>
  );
}
