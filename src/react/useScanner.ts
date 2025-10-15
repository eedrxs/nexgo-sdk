import { useState, useEffect, useMemo, useCallback } from 'react';
import { NexgoScanner } from '../core/scanner';
import type { ScanResult, ScannerConfig } from '../types';

/**
 * React hook for Nexgo Scanner
 */
export function useScanner() {
  const scanner = useMemo(() => new NexgoScanner(), []);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastScan, setLastScan] = useState<ScanResult | null>(null);

  useEffect(() => {
    if (scanner.isAvailable()) {
      setIsReady(true);
      setError(null);

      // Setup scan callback
      scanner.onScan((result) => {
        setLastScan(result);
      });
    } else {
      setError('NexgoScanner not available. Are you running in the Android app?');
    }

    return () => {
      scanner.offScan();
    };
  }, [scanner]);

  const startScan = useCallback(
    (config?: ScannerConfig) => {
      scanner.startScan(config);
    },
    [scanner]
  );

  const stopScan = useCallback(() => {
    scanner.stopScan();
  }, [scanner]);

  return {
    scanner,
    isReady,
    error,
    lastScan,
    startScan,
    stopScan,
  };
}