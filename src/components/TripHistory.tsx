import type { Trip } from '../types';
import { formatDistance, formatDuration, formatCurrency, formatDate } from '../utils/formatters';

interface TripHistoryProps {
  trips: Trip[];
}

export function TripHistory({ trips }: TripHistoryProps) {
  if (trips.length === 0) {
    return (
      <div className="trip-history trip-history--empty">
        <p>No trips yet. Pick a destination and start walking!</p>
      </div>
    );
  }

  return (
    <div className="trip-history">
      <h3 className="trip-history__title">Trip History</h3>
      <ul className="trip-history__list">
        {trips.map((trip) => (
          <li key={trip.id} className="trip-history__item">
            <div className="trip-history__item-header">
              <span className="trip-history__item-name">{trip.destination.name}</span>
              <span className="trip-history__item-savings">{formatCurrency(trip.estimatedSavings)}</span>
            </div>
            <div className="trip-history__item-details">
              <span>{formatDistance(trip.distanceMeters)}</span>
              <span className="trip-history__dot">&middot;</span>
              <span>{formatDuration(trip.durationSeconds)}</span>
              <span className="trip-history__dot">&middot;</span>
              <span>{formatDate(trip.completedAt)}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
