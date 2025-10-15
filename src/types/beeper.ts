import type { SdkResult, BeeperDuration } from './enums';

/**
 * Beeper tone types
 */
export enum BeeperTone {
  SUCCESS = 0,
  ERROR = 1,
  WARNING = 2,
  NOTIFICATION = 3,
}

/**
 * Native Nexgo Beeper interface (exposed by Android WebView)
 */
export interface NexgoBeeperInterface {
  initBeeper(): SdkResult;
  beep(duration: number): void;
  beepTone(tone: BeeperTone, duration?: number): void;
  stopBeep(): void;
}

declare global {
  interface Window {
    NexgoBeeper?: NexgoBeeperInterface;
  }
}