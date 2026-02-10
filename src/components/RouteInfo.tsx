import type { RouteDetails, Destination } from '../types';
import { formatDistance, formatDuration, formatCurrency } from '../utils/formatters';
import { CompleteTrip } from './CompleteTrip';

interface RouteInfoProps {
  destination: Destination;
  routeDetails: RouteDetails;
  loading: boolean;
  onComplete: () => void;
}

export function RouteInfo({ destination, routeDetails, loading, onComplete }: RouteInfoProps) {
  if (loading) {
    return <div className="route-info route-info--loading">Calculating route...</div>;
  }

  return (
    <div className="route-info">
      <h3 className="route-info__destination">{destination.name}</h3>
      <p className="route-info__address">{destination.address}</p>
      <div className="route-info__stats">
        <div className="route-info__stat">
          <span className="route-info__stat-value">{formatDistance(routeDetails.distanceMeters)}</span>
          <span className="route-info__stat-label">distance</span>
        </div>
        <div className="route-info__stat">
          <span className="route-info__stat-value">{formatDuration(routeDetails.durationSeconds)}</span>
          <span className="route-info__stat-label">walk time</span>
        </div>
        <div className="route-info__stat route-info__stat--savings">
          <span className="route-info__stat-value">{formatCurrency(routeDetails.estimatedSavings)}</span>
          <span className="route-info__stat-label">saved</span>
        </div>
      </div>
      <CompleteTrip onComplete={onComplete} />
    </div>
  );
}
