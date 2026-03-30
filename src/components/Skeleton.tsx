import './Skeleton.css';

export function CurrentWeatherSkeleton() {
  return (
    <div className="current-weather animate-fade-in">
      <div className="skeleton skeleton-title"></div>
      <div className="skeleton skeleton-large"></div>
      <div className="skeleton skeleton-medium"></div>
      <div className="details-grid">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="detail-card">
            <div className="skeleton skeleton-small"></div>
            <div className="skeleton skeleton-small"></div>
            <div className="skeleton skeleton-small"></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ForecastSkeleton() {
  return (
    <div className="forecast animate-fade-in">
      <div className="skeleton skeleton-title"></div>
      <div className="forecast-grid">
        {[...Array(7)].map((_, i) => (
          <div key={i} className="forecast-card">
            <div className="skeleton skeleton-small"></div>
            <div className="skeleton skeleton-small"></div>
            <div className="skeleton skeleton-small"></div>
</div>
        ))}
      </div>
    </div>
  );
}

export function HourlyForecastSkeleton() {
  return (
    <div className="hourly-forecast animate-fade-in">
      <div className="skeleton skeleton-title"></div>
      <div className="hourly-scroll">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="hourly-item">
            <div className="skeleton skeleton-small"></div>
            <div className="skeleton skeleton-small"></div>
            <div className="skeleton skeleton-small"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
