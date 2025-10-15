import { useState, useEffect, useMemo, useCallback } from 'react';
import { NexgoBeeper } from '../core/beeper';
import { BeeperTone, BeeperDuration } from '../types';

/**
 * React hook for Nexgo Beeper
 */
export function useBeeper() {
  const beeper = useMemo(() => new NexgoBeeper(), []);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (beeper.isAvailable()) {
      setIsReady(true);
      setError(null);
    } else {
      setError('NexgoBeeper not available. Are you running in the Android app?');
    }
  }, [beeper]);

  const beep = useCallback(
    (duration?: number) => {
      beeper.beep(duration);
    },
    [beeper]
  );

  const beepTone = useCallback(
    (tone: BeeperTone, duration?: number) => {
      beeper.beepTone(tone, duration);
    },
    [beeper]
  );

  const success = useCallback(() => {
    beeper.success();
  }, [beeper]);

  const errorBeep = useCallback(() => {
    beeper.error();
  }, [beeper]);

  const warning = useCallback(() => {
    beeper.warning();
  }, [beeper]);

  const notification = useCallback(() => {
    beeper.notification();
  }, [beeper]);

  const stopBeep = useCallback(() => {
    beeper.stopBeep();
  }, [beeper]);

  return {
    beeper,
    isReady,
    error,
    beep,
    beepTone,
    success,
    errorBeep,
    warning,
    notification,
    stopBeep,
  };
}