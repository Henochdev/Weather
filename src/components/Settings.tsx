import { useSettings } from '../context/SettingsContext';
import './Settings.css';

export function Settings() {
  const { settings, setTempUnit, setSpeedUnit, setTheme } = useSettings();

  return (
    <div className="settings">
      <div className="settings-group">
        <label>Тема:</label>
        <div className="settings-buttons">
          <button
            className={`settings-btn ${settings.theme === 'light' ? 'active' : ''}`}
            onClick={() => setTheme('light')}
          >
            ☀️ Светлая
          </button>
          <button
            className={`settings-btn ${settings.theme === 'dark' ? 'active' : ''}`}
            onClick={() => setTheme('dark')}
          >
            🌙 Темная
          </button>
        </div>
      </div>

      <div className="settings-group">
        <label>Температура:</label>
        <div className="settings-buttons">
          <button
            className={`settings-btn ${settings.tempUnit === 'C' ? 'active' : ''}`}
            onClick={() => setTempUnit('C')}
          >
            °C
          </button>
          <button
            className={`settings-btn ${settings.tempUnit === 'F' ? 'active' : ''}`}
            onClick={() => setTempUnit('F')}
          >
            °F
          </button>
        </div>
      </div>

      <div className="settings-group">
        <label>Скорость ветра:</label>
        <div className="settings-buttons">
          <button
            className={`settings-btn ${settings.speedUnit === 'kmh' ? 'active' : ''}`}
            onClick={() => setSpeedUnit('kmh')}
          >
            км/ч
          </button>
          <button
            className={`settings-btn ${settings.speedUnit === 'ms' ? 'active' : ''}`}
            onClick={() => setSpeedUnit('ms')}
          >
            м/с
          </button>
        </div>
      </div>
    </div>
  );
}
