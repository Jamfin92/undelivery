import { Map, AdvancedMarker, Pin, useMap } from '@vis.gl/react-google-maps';
import { useEffect, useRef } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import { MAP_ID } from '../constants';
import type { Destination } from '../types';

interface MapViewProps {
  center: { lat: number; lng: number };
  userPosition: { lat: number; lng: number };
  destination: Destination | null;
  route: google.maps.DirectionsResult | null;
}

export function MapView({ center, userPosition, destination, route }: MapViewProps) {
  const map = useMap();
  const routesLib = useMapsLibrary('routes');
  const rendererRef = useRef<google.maps.DirectionsRenderer | null>(null);

  // Render route polyline
  useEffect(() => {
    if (!map || !routesLib) return;

    if (!rendererRef.current) {
      rendererRef.current = new routesLib.DirectionsRenderer({
        suppressMarkers: true,
        polylineOptions: {
          strokeColor: '#22c55e',
          strokeWeight: 5,
          strokeOpacity: 0.8,
        },
      });
    }

    if (route) {
      rendererRef.current.setMap(map);
      rendererRef.current.setDirections(route);
    } else {
      rendererRef.current.setMap(null);
    }

    return () => {
      rendererRef.current?.setMap(null);
    };
  }, [map, routesLib, route]);

  // Fit bounds when destination is selected
  useEffect(() => {
    if (!map || !destination) return;
    const bounds = new google.maps.LatLngBounds();
    bounds.extend(userPosition);
    bounds.extend({ lat: destination.lat, lng: destination.lng });
    map.fitBounds(bounds, { top: 80, bottom: 80, left: 40, right: 40 });
  }, [map, destination, userPosition]);

  return (
    <Map
      defaultCenter={center}
      defaultZoom={14}
      mapId={MAP_ID}
      gestureHandling="greedy"
      disableDefaultUI={false}
      style={{ width: '100%', height: '100%' }}
    >
      <AdvancedMarker position={userPosition} title="You are here">
        <Pin background="#3b82f6" borderColor="#1d4ed8" glyphColor="#fff" />
      </AdvancedMarker>

      {destination && (
        <AdvancedMarker
          position={{ lat: destination.lat, lng: destination.lng }}
          title={destination.name}
        >
          <Pin background="#22c55e" borderColor="#16a34a" glyphColor="#fff" />
        </AdvancedMarker>
      )}
    </Map>
  );
}
