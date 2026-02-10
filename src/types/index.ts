export interface Destination {
  name: string;
  address: string;
  lat: number;
  lng: number;
}

export interface RouteDetails {
  distanceMeters: number;
  durationSeconds: number;
  estimatedSavings: number;
}

export interface Trip {
  id: string;
  destination: Destination;
  distanceMeters: number;
  durationSeconds: number;
  estimatedSavings: number;
  completedAt: string;
}

export interface TripStats {
  totalTrips: number;
  totalDistanceMeters: number;
  totalSavings: number;
}
