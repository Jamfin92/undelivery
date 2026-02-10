import { useState } from 'react';

interface CompleteTripProps {
  onComplete: () => void;
}

export function CompleteTrip({ onComplete }: CompleteTripProps) {
  const [celebrated, setCelebrated] = useState(false);

  const handleClick = () => {
    setCelebrated(true);
    onComplete();
    setTimeout(() => setCelebrated(false), 2000);
  };

  return (
    <button
      className={`complete-trip-btn ${celebrated ? 'complete-trip-btn--celebrated' : ''}`}
      onClick={handleClick}
    >
      {celebrated ? 'Nice work!' : "I walked it!"}
    </button>
  );
}
