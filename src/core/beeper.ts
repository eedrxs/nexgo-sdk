import type { NexgoBeeperInterface } from "../types";
import { SdkResult, BeeperTone, BeeperDuration } from "../types";

/**
 * Core Nexgo Beeper wrapper class
 * Framework-agnostic implementation for beeper operations
 */
export class NexgoBeeper {
  private native: NexgoBeeperInterface | null = null;

  constructor() {
    if (typeof window !== "undefined" && window.NexgoBeeper) {
      this.native = window.NexgoBeeper;
    }
  }

  /**
   * Convenience method: Play warning beep
   */
  warning(): void {
    this.beepTone(BeeperTone.WARNING, BeeperDuration.MEDIUM);
  }

  /**
   * Convenience method: Play notification beep
   */
  notification(): void {
    this.beepTone(BeeperTone.NOTIFICATION, BeeperDuration.SHORT);
  }

  /**
   * Check if beeper is available
   */
  isAvailable(): boolean {
    return this.native !== null;
  }

  /**
   * Initialize the beeper
   */
  initBeeper(): SdkResult {
    if (!this.native) {
      console.error("Beeper not available");
      return SdkResult.Fail;
    }
    return this.native.initBeeper();
  }

  /**
   * Play a simple beep with custom duration
   */
  beep(duration: number = BeeperDuration.MEDIUM): void {
    if (!this.native) {
      console.error("Beeper not available");
      return;
    }
    this.native.beep(duration);
  }

  /**
   * Play a beep with predefined tone
   */
  beepTone(tone: BeeperTone, duration?: number): void {
    if (!this.native) {
      console.error("Beeper not available");
      return;
    }
    this.native.beepTone(tone, duration);
  }

  /**
   * Stop any currently playing beep
   */
  stopBeep(): void {
    if (!this.native) {
      console.error("Beeper not available");
      return;
    }
    this.native.stopBeep();
  }

  /**
   * Convenience method: Play success beep
   */
  success(): void {
    this.beepTone(BeeperTone.SUCCESS, BeeperDuration.SHORT);
  }

  /**
   * Convenience method: Play error beep
   */
  error(): void {
    this.beepTone(BeeperTone.ERROR, BeeperDuration.LONG);
  }
}
