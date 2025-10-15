import type {
  NexgoPinpadInterface,
  PinResult,
  PinpadConfig,
} from '../types';
import { SdkResult } from '../types';

/**
 * Core Nexgo Pinpad wrapper class
 * Framework-agnostic implementation for PIN pad operations
 */
export class NexgoPinpad {
  private native: NexgoPinpadInterface | null = null;
  private pinCallback: ((result: PinResult) => void) | null = null;

  constructor() {
    if (typeof window !== 'undefined' && window.NexgoPinpad) {
      this.native = window.NexgoPinpad;
      this.setupNativeCallback();
    }
  }

  /**
   * Check if pinpad is available
   */
  isAvailable(): boolean {
    return this.native !== null;
  }

  /**
   * Setup the native callback bridge
   */
  private setupNativeCallback(): void {
    if (!this.native) return;

    this.native.setPinCallback((resultJson: string) => {
      try {
        const result: PinResult = JSON.parse(resultJson);
        if (this.pinCallback) {
          this.pinCallback(result);
        }
      } catch (error) {
        console.error('Failed to parse PIN result:', error);
        if (this.pinCallback) {
          this.pinCallback({
            success: false,
            error: 'Failed to parse PIN result',
          });
        }
      }
    });
  }

  /**
   * Initialize the pinpad
   */
  initPinpad(): SdkResult {
    if (!this.native) {
      console.error('Pinpad not available');
      return SdkResult.Fail;
    }
    return this.native.initPinpad();
  }

  /**
   * Start PIN entry with optional configuration
   */
  startPinEntry(config?: PinpadConfig): void {
    if (!this.native) {
      console.error('Pinpad not available');
      return;
    }
    const configStr = config ? JSON.stringify(config) : undefined;
    this.native.startPinEntry(configStr);
  }

  /**
   * Cancel PIN entry
   */
  cancelPinEntry(): void {
    if (!this.native) {
      console.error('Pinpad not available');
      return;
    }
    this.native.cancelPinEntry();
  }

  /**
   * Get the encrypted PIN
   */
  getEncryptedPin(): PinResult | null {
    if (!this.native) {
      console.error('Pinpad not available');
      return null;
    }
    try {
      const resultJson = this.native.getEncryptedPin();
      return JSON.parse(resultJson);
    } catch (error) {
      console.error('Failed to parse encrypted PIN:', error);
      return null;
    }
  }

  /**
   * Set callback for PIN entry results
   */
  onPinEntry(callback: (result: PinResult) => void): void {
    this.pinCallback = callback;
  }

  /**
   * Remove PIN entry callback
   */
  offPinEntry(): void {
    this.pinCallback = null;
  }
}