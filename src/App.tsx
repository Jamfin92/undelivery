import { useState, useCallback, useEffect, useRef } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { MapView } from './components/MapView';
import { SearchBar } from './components/SearchBar';
import { RouteInfo } from './components/RouteInfo';
import { SavingsDashboard } from './components/SavingsDashboard';
import { TripHistory } from './components/TripHistory';
import { OrderPreparing } from './components/OrderPreparing';
import { PickupSuccess } from './components/PickupSuccess';
import { useGeolocation } from './hooks/useGeolocation';
import { useDirections } from './hooks/useDirections';
import { useArrivalDetection } from './hooks/useArrivalDetection';
import { useTripStore } from './hooks/useTripStore';
import type { Destination } from './types';
import './App.css';

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '';

type OrderPhase = 'idle' | 'preparing' | 'walking' | 'arrived';

function AppContent() {
  const { position, loading: geoLoading } = useGeolocation();
  const [destination, setDestination] = useState<Destination | null>(null);
  const [isDroppedPin, setIsDroppedPin] = useState(false);
  const [orderPhase, setOrderPhase] = useState<OrderPhase>('idle');
  const { trips, addTrip, stats } = useTripStore();
  const preparingTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const destCoords = destination ? { lat: destination.lat, lng: destination.lng } : null;
  const { route, routeDetails, loading: routeLoading } = useDirections(position, destCoords);

  // Clean up preparing timer on unmount
  useEffect(() => {
    return () => {
      if (preparingTimerRef.current) clearTimeout(preparingTimerRef.current);
    };
  }, []);

  const startOrder = useCallback((dest: Destination, dropped: boolean) => {
    setDestination(dest);
    setIsDroppedPin(dropped);
    setOrderPhase('preparing');

    if (preparingTimerRef.current) clearTimeout(preparingTimerRef.current);
    preparingTimerRef.current = setTimeout(() => {
      setOrderPhase('walking');
    }, 2000);
  }, []);

  const handleSelect = useCallback((dest: Destination) => {
    startOrder(dest, false);
  }, [startOrder]);

  const handleMapClick = useCallback((lat: number, lng: number) => {
    if (orderPhase !== 'idle') return;
    const dest: Destination = {
      name: 'Pickup Spot',
      address: 'Dropped pin',
      lat,
      lng,
    };
    startOrder(dest, true);
  }, [orderPhase, startOrder]);

  const handleArrive = useCallback(() => {
    setOrderPhase('arrived');
  }, []);

  const { distanceRemaining } = useArrivalDetection(
    orderPhase === 'walking' ? position : null,
    orderPhase === 'walking' ? destCoords : null,
    handleArrive
  );

  const handleComplete = useCallback(() => {
    if (destination && routeDetails) {
      addTrip(destination, routeDetails);
    }
    setDestination(null);
    setIsDroppedPin(false);
    setOrderPhase('idle');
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
            isDroppedPin={isDroppedPin}
            onMapClick={handleMapClick}
          />
        )}
      </div>

      {orderPhase === 'preparing' && <OrderPreparing />}

      {destination && routeDetails && orderPhase !== 'preparing' && (
        <RouteInfo
          destination={destination}
          routeDetails={routeDetails}
          loading={routeLoading}
          onComplete={handleComplete}
          orderPhase={orderPhase}
          distanceRemaining={distanceRemaining}
        />
      )}
      {destination && routeLoading && (
        <div className="route-info route-info--loading">Calculating route...</div>
      )}

      {orderPhase === 'arrived' && routeDetails && (
        <PickupSuccess routeDetails={routeDetails} onDone={handleComplete} />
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
