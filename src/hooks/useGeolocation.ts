import { useState, useEffect } from 'react';
import { DEFAULT_CENTER } from '../constants';

interface GeolocationState {
  position: { lat: number; lng: number };
  loading: boolean;
  error: string | null;
}

export function useGeolocation(): GeolocationState {
  const [state, setState] = useState<GeolocationState>({
    position: DEFAULT_CENTER,
    loading: true,
    error: null,
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setState({ position: DEFAULT_CENTER, loading: false, error: 'Geolocation not supported' });
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        setState({
          position: { lat: pos.coords.latitude, lng: pos.coords.longitude },
          loading: false,
          error: null,
        });
      },
      (err) => {
        setState((prev) => ({
          position: prev.loading ? DEFAULT_CENTER : prev.position,
          loading: false,
          error: err.message,
        }));
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );

    return () => {
      navigator.geolocation.clearWatch(watchId);
    };
  }, []);

  return state;
}
