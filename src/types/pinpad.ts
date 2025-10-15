import type { SdkResult } from './enums';

/**
 * PIN entry result
 */
export interface PinResult {
  success: boolean;
  encryptedPin?: string;
  ksn?: string;
  error?: string;
}

/**
 * PIN pad configuration
 */
export interface PinpadConfig {
  timeout?: number;
  minLength?: number;
  maxLength?: number;
  message?: string;
}

/**
 * PIN entry mode
 */
export enum PinEntryMode {
  ONLINE = 0,
  OFFLINE = 1,
}

/**
 * Native Nexgo Pinpad interface (exposed by Android WebView)
 */
export interface NexgoPinpadInterface {
  initPinpad(): SdkResult;
  startPinEntry(config?: string): void;
  cancelPinEntry(): void;
  getEncryptedPin(): string;
  setPinCallback(callback: (result: string) => void): void;
}

declare global {
  interface Window {
    NexgoPinpad?: NexgoPinpadInterface;
  }
}