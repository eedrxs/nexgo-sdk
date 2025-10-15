import { useState, useEffect, useMemo } from 'react';
import { NexgoPrinter } from '../core/printer';

/**
 * React hook for Nexgo Printer
 */
export function usePrinter() {
  const printer = useMemo(() => new NexgoPrinter(), []);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (printer.isAvailable()) {
      setIsReady(true);
      setError(null);
    } else {
      setError('NexgoPrinter not available. Are you running in the Android app?');
    }
  }, [printer]);

  return {
    printer,
    isReady,
    error,
  };
}