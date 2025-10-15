import { useMemo } from 'react';
import { usePrinter } from './usePrinter';
import { useScanner } from './useScanner';
import { usePinpad } from './usePinpad';
import { useBeeper } from './useBeeper';

/**
 * Main React hook for Nexgo SDK
 * Provides access to all device hooks
 */
export function useNexgo() {
  const printerHook = usePrinter();
  const scannerHook = useScanner();
  const pinpadHook = usePinpad();
  const beeperHook = useBeeper();

  const isReady = useMemo(() => {
    return (
      printerHook.isReady ||
      scannerHook.isReady ||
      pinpadHook.isReady ||
      beeperHook.isReady
    );
  }, [
    printerHook.isReady,
    scannerHook.isReady,
    pinpadHook.isReady,
    beeperHook.isReady,
  ]);

  const availability = useMemo(() => {
    return {
      printer: printerHook.isReady,
      scanner: scannerHook.isReady,
      pinpad: pinpadHook.isReady,
      beeper: beeperHook.isReady,
    };
  }, [
    printerHook.isReady,
    scannerHook.isReady,
    pinpadHook.isReady,
    beeperHook.isReady,
  ]);

  return {
    // Overall status
    isReady,
    availability,

    // Individual device hooks
    printer: printerHook,
    scanner: scannerHook,
    pinpad: pinpadHook,
    beeper: beeperHook,
  };
}