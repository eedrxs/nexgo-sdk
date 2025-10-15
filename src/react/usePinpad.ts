import { useState, useEffect, useMemo, useCallback } from 'react';
import { NexgoPinpad } from '../core/pinpad';
import type { PinResult, PinpadConfig } from '../types';

/**
 * React hook for Nexgo Pinpad
 */
export function usePinpad() {
  const pinpad = useMemo(() => new NexgoPinpad(), []);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastPin, setLastPin] = useState<PinResult | null>(null);

  useEffect(() => {
    if (pinpad.isAvailable()) {
      setIsReady(true);
      setError(null);

      // Setup PIN callback
      pinpad.onPinEntry((result) => {
        setLastPin(result);
      });
    } else {
      setError('NexgoPinpad not available. Are you running in the Android app?');
    }

    return () => {
      pinpad.offPinEntry();
    };
  }, [pinpad]);

  const startPinEntry = useCallback(
    (config?: PinpadConfig) => {
      pinpad.startPinEntry(config);
    },
    [pinpad]
  );

  const cancelPinEntry = useCallback(() => {
    pinpad.cancelPinEntry();
  }, [pinpad]);

  return {
    pinpad,
    isReady,
    error,
    lastPin,
    startPinEntry,
    cancelPinEntry,
  };
}