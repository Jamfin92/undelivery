import { useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { STORAGE_KEYS } from '../constants';
import type { Trip, TripStats, Destination, RouteDetails } from '../types';

export function useTripStore() {
  const [trips, setTrips] = useLocalStorage<Trip[]>(STORAGE_KEYS.TRIPS, []);

  const addTrip = useCallback(
    (destination: Destination, routeDetails: RouteDetails) => {
      const trip: Trip = {
        id: crypto.randomUUID(),
        destination,
        distanceMeters: routeDetails.distanceMeters,
        durationSeconds: routeDetails.durationSeconds,
        estimatedSavings: routeDetails.estimatedSavings,
        completedAt: new Date().toISOString(),
      };
      setTrips((prev) => [trip, ...prev]);
      return trip;
    },
    [setTrips]
  );

  const stats: TripStats = useMemo(() => {
    return trips.reduce(
      (acc, trip) => ({
        totalTrips: acc.totalTrips + 1,
        totalDistanceMeters: acc.totalDistanceMeters + trip.distanceMeters,
        totalSavings: acc.totalSavings + trip.estimatedSavings,
      }),
      { totalTrips: 0, totalDistanceMeters: 0, totalSavings: 0 }
    );
  }, [trips]);

  return { trips, addTrip, stats };
}
