import { useState, useEffect, useRef } from 'react';

interface Coords {
  lat: number;
  lng: number;
}

interface ArrivalDetectionResult {
  distanceRemaining: number | null;
  hasArrived: boolean;
}

const ARRIVAL_THRESHOLD_METERS = 50;

function haversineDistance(a: Coords, b: Coords): number {
  const R = 6371000; // Earth radius in meters
  const toRad = (deg: number) => (deg * Math.PI) / 180;

  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);

  const sinDLat = Math.sin(dLat / 2);
  const sinDLng = Math.sin(dLng / 2);

  const h =
    sinDLat * sinDLat +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinDLng * sinDLng;

  return R * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

export function useArrivalDetection(
  userPosition: Coords | null,
  destination: Coords | null,
  onArrive: () => void
): ArrivalDetectionResult {
  const [hasArrived, setHasArrived] = useState(false);
  const [distanceRemaining, setDistanceRemaining] = useState<number | null>(null);
  const firedRef = useRef(false);

  // Reset when destination changes
  useEffect(() => {
    setHasArrived(false);
    firedRef.current = false;
    setDistanceRemaining(null);
  }, [destination?.lat, destination?.lng]);

  useEffect(() => {
    if (!userPosition || !destination) {
      setDistanceRemaining(null);
      return;
    }

    const distance = haversineDistance(userPosition, destination);
    setDistanceRemaining(distance);

    if (distance <= ARRIVAL_THRESHOLD_METERS && !firedRef.current) {
      firedRef.current = true;
      setHasArrived(true);
      onArrive();
    }
  }, [userPosition, destination, onArrive]);

  return { distanceRemaining, hasArrived };
}
