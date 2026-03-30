/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useContext, useEffect, type ReactNode } from 'react';

export type TemperatureUnit = 'C' | 'F';
export type SpeedUnit = 'kmh' | 'ms';
export type Theme = 'light' | 'dark';

interface Settings {
  tempUnit: TemperatureUnit;
  speedUnit: SpeedUnit;
  theme: Theme;
}

interface SettingsContextType {
  settings: Settings;
  setTempUnit: (unit: TemperatureUnit) => void;
  setSpeedUnit: (unit: SpeedUnit) => void;
  setTheme: (theme: Theme) => void;
  convertTemp: (celsius: number) => number;
  convertSpeed: (kmh: number) => number;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(() => {
    const saved = localStorage.getItem('weather_settings');
    return saved ? JSON.parse(saved) : { tempUnit: 'C', speedUnit: 'kmh', theme: 'dark' };
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', settings.theme);
  }, [settings.theme]);

  const setTempUnit = (unit: TemperatureUnit) => {
    const newSettings = { ...settings, tempUnit: unit };
    setSettings(newSettings);
    localStorage.setItem('weather_settings', JSON.stringify(newSettings));
  };

  const setSpeedUnit = (unit: SpeedUnit) => {
    const newSettings = { ...settings, speedUnit: unit };
    setSettings(newSettings);
    localStorage.setItem('weather_settings', JSON.stringify(newSettings));
  };

  const setTheme = (theme: Theme) => {
    const newSettings = { ...settings, theme };
    setSettings(newSettings);
    localStorage.setItem('weather_settings', JSON.stringify(newSettings));
  };

  const convertTemp = (celsius: number) => {
    return settings.tempUnit === 'F' ? (celsius * 9) / 5 + 32 : celsius;
  };

  const convertSpeed = (kmh: number) => {
    return settings.speedUnit === 'ms' ? kmh / 3.6 : kmh;
  };

  return (
    <SettingsContext.Provider value={{ settings, setTempUnit, setSpeedUnit, setTheme, convertTemp, convertSpeed }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within SettingsProvider');
  }
  return context;
}
