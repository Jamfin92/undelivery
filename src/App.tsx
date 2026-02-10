import { useState, useCallback } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { MapView } from './components/MapView';
import { SearchBar } from './components/SearchBar';
import { RouteInfo } from './components/RouteInfo';
import { SavingsDashboard } from './components/SavingsDashboard';
import { TripHistory } from './components/TripHistory';
import { useGeolocation } from './hooks/useGeolocation';
import { useDirections } from './hooks/useDirections';
import { useTripStore } from './hooks/useTripStore';
import type { Destination } from './types';
import './App.css';

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '';

function AppContent() {
  const { position, loading: geoLoading } = useGeolocation();
  const [destination, setDestination] = useState<Destination | null>(null);
  const { trips, addTrip, stats } = useTripStore();

  const destCoords = destination ? { lat: destination.lat, lng: destination.lng } : null;
  const { route, routeDetails, loading: routeLoading } = useDirections(position, destCoords);

  const handleSelect = useCallback((dest: Destination) => {
    setDestination(dest);
  }, []);

  const handleComplete = useCallback(() => {
    if (destination && routeDetails) {
      addTrip(destination, routeDetails);
      setDestination(null);
    }
  }, [destination, routeDetails, addTrip]);

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Undelivery</h1>
        <p className="app__tagline">Walk it off</p>
      </header>

      <SavingsDashboard stats={stats} />

      <SearchBar onSelect={handleSelect} />

      <div className="app__map-container">
        {geoLoading ? (
          <div className="app__loading">Finding your location...</div>
        ) : (
          <MapView
            center={position}
            userPosition={position}
            destination={destination}
            route={route}
          />
        )}
      </div>

      {destination && routeDetails && (
        <RouteInfo
          destination={destination}
          routeDetails={routeDetails}
          loading={routeLoading}
          onComplete={handleComplete}
        />
      )}
      {destination && routeLoading && (
        <div className="route-info route-info--loading">Calculating route...</div>
      )}

      <TripHistory trips={trips} />
    </div>
  );
}

export default function App() {
  if (!API_KEY) {
    return (
      <div className="app app--error">
        <h1>Undelivery</h1>
        <p>Missing Google Maps API key. Add <code>VITE_GOOGLE_MAPS_API_KEY</code> to your <code>.env</code> file.</p>
      </div>
    );
  }

  return (
    <APIProvider apiKey={API_KEY}>
      <AppContent />
    </APIProvider>
  );
}
