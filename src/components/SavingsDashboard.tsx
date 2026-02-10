import type { TripStats } from '../types';
import { formatCurrency, formatDistance } from '../utils/formatters';

interface SavingsDashboardProps {
  stats: TripStats;
}

export function SavingsDashboard({ stats }: SavingsDashboardProps) {
  if (stats.totalTrips === 0) return null;

  return (
    <div className="savings-dashboard">
      <div className="savings-dashboard__main">
        <span className="savings-dashboard__amount">{formatCurrency(stats.totalSavings)}</span>
        <span className="savings-dashboard__label">saved by walking</span>
      </div>
      <div className="savings-dashboard__secondary">
        <span>{stats.totalTrips} {stats.totalTrips === 1 ? 'trip' : 'trips'}</span>
        <span className="savings-dashboard__dot">&middot;</span>
        <span>{formatDistance(stats.totalDistanceMeters)}</span>
      </div>
    </div>
  );
}
