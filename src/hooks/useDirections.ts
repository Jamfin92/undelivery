import { useState, useEffect, useCallback } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import type { RouteDetails } from '../types';
import { calculateSavings } from '../utils/savings';

interface DirectionsState {
  route: google.maps.DirectionsResult | null;
  routeDetails: RouteDetails | null;
  loading: boolean;
  error: string | null;
}

export function useDirections(
  origin: { lat: number; lng: number } | null,
  destination: { lat: number; lng: number } | null
): DirectionsState {
  const routesLib = useMapsLibrary('routes');
  const [state, setState] = useState<DirectionsState>({
    route: null,
    routeDetails: null,
    loading: false,
    error: null,
  });

  const fetchRoute = useCallback(() => {
    if (!routesLib || !origin || !destination) {
      setState({ route: null, routeDetails: null, loading: false, error: null });
      return;
    }

    setState((prev) => ({ ...prev, loading: true, error: null }));

    const service = new routesLib.DirectionsService();
    service.route(
      {
        origin,
        destination,
        travelMode: google.maps.TravelMode.WALKING,
      },
      (result, status) => {
        if (status === google.maps.DirectionsStatus.OK && result) {
          const leg = result.routes[0]?.legs[0];
          const distanceMeters = leg?.distance?.value ?? 0;
          const durationSeconds = leg?.duration?.value ?? 0;
          setState({
            route: result,
            routeDetails: {
              distanceMeters,
              durationSeconds,
              estimatedSavings: calculateSavings(),
            },
            loading: false,
            error: null,
          });
        } else {
          setState({
            route: null,
            routeDetails: null,
            loading: false,
            error: `Directions failed: ${status}`,
          });
        }
      }
    );
  }, [routesLib, origin, destination]);

  useEffect(() => {
    fetchRoute();
  }, [fetchRoute]);

  return state;
}
