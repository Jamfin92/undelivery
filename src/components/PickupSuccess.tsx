import { formatDistance, formatDuration, formatCurrency } from '../utils/formatters';
import type { RouteDetails } from '../types';

interface PickupSuccessProps {
  routeDetails: RouteDetails;
  onDone: () => void;
}

export function PickupSuccess({ routeDetails, onDone }: PickupSuccessProps) {
  return (
    <div className="pickup-success">
      <div className="pickup-success__card">
        <div className="pickup-success__food-tray">
          <span className="pickup-success__food pickup-success__food--burger">🍔</span>
          <span className="pickup-success__food pickup-success__food--fries">🍟</span>
          <span className="pickup-success__food pickup-success__food--drink">🥤</span>
        </div>

        <h2 className="pickup-success__heading">Order Picked Up!</h2>
        <p className="pickup-success__subtext">You walked it. Delivery fee: $0.</p>

        <div className="pickup-success__stats">
          <div className="pickup-success__stat">
            <span className="pickup-success__stat-value">
              {formatDistance(routeDetails.distanceMeters)}
            </span>
            <span className="pickup-success__stat-label">walked</span>
          </div>
          <div className="pickup-success__stat">
            <span className="pickup-success__stat-value">
              {formatDuration(routeDetails.durationSeconds)}
            </span>
            <span className="pickup-success__stat-label">walk time</span>
          </div>
          <div className="pickup-success__stat">
            <span className="pickup-success__stat-value pickup-success__stat-value--savings">
              {formatCurrency(routeDetails.estimatedSavings)}
            </span>
            <span className="pickup-success__stat-label">saved</span>
          </div>
        </div>

        <button className="pickup-success__btn" onClick={onDone}>
          Done
        </button>
      </div>
    </div>
  );
}
