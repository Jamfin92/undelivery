import { useEffect, useRef } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import type { Destination } from '../types';

interface SearchBarProps {
  onSelect: (destination: Destination) => void;
}

export function SearchBar({ onSelect }: SearchBarProps) {
  const placesLib = useMapsLibrary('places');
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!placesLib || !containerRef.current) return;

    // Use the new PlaceAutocompleteElement web component
    const autocomplete = new (placesLib as any).PlaceAutocompleteElement({
      componentRestrictions: { country: 'us' },
    });

    autocomplete.style.width = '100%';
    autocomplete.style.fontSize = '16px';

    containerRef.current.innerHTML = '';
    containerRef.current.appendChild(autocomplete);
    inputRef.current = autocomplete;

    const handleSelect = async (e: any) => {
      const place = e.place;
      if (!place) return;

      await place.fetchFields({
        fields: ['displayName', 'formattedAddress', 'location'],
      });

      const location = place.location;
      if (!location) return;

      onSelect({
        name: place.displayName ?? place.formattedAddress ?? 'Unknown',
        address: place.formattedAddress ?? '',
        lat: location.lat(),
        lng: location.lng(),
      });
    };

    autocomplete.addEventListener('gmp-placeselect', handleSelect);

    return () => {
      autocomplete.removeEventListener('gmp-placeselect', handleSelect);
    };
  }, [placesLib, onSelect]);

  return (
    <div className="search-bar">
      <div ref={containerRef} className="search-bar-input" />
    </div>
  );
}
