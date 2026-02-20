import type { RouteDetails, Destination } from '../types';
import { formatDistance, formatDuration, formatCurrency } from '../utils/formatters';
import { CompleteTrip } from './CompleteTrip';

type OrderPhase = 'idle' | 'preparing' | 'walking' | 'arrived';

interface RouteInfoProps {
  destination: Destination;
  routeDetails: RouteDetails;
  loading: boolean;
  onComplete: () => void;
  orderPhase?: OrderPhase;
  distanceRemaining?: number | null;
}

export function RouteInfo({ destination, routeDetails, loading, onComplete, orderPhase, distanceRemaining }: RouteInfoProps) {
  if (loading) {
    return <div className="route-info route-info--loading">Calculating route...</div>;
  }

  const isWalking = orderPhase === 'walking';

  return (
    <div className={`route-info ${isWalking ? 'route-info--walking' : ''}`}>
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

      {isWalking ? (
        <div className="route-info__walking-status">
          <span className="route-info__walking-icon">🚶</span>
          <span className="route-info__walking-text">
            Walking to pickup...
            {distanceRemaining != null && (
              <> &mdash; {formatDistance(distanceRemaining)} remaining</>
            )}
          </span>
        </div>
      ) : (
        <CompleteTrip onComplete={onComplete} />
      )}
    </div>
  );
}
