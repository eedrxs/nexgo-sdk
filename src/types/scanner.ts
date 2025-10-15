import type { SdkResult, ScanDecodeType } from './enums';

/**
 * Scan result data
 */
export interface ScanResult {
  success: boolean;
  data?: string;
  type?: ScanDecodeType;
  error?: string;
}

/**
 * Scanner configuration options
 */
export interface ScannerConfig {
  timeout?: number;
  decodeType?: ScanDecodeType;
  continuous?: boolean;
}

/**
 * Native Nexgo Scanner interface (exposed by Android WebView)
 */
export interface NexgoScannerInterface {
  initScanner(): SdkResult;
  startScan(config?: string): void;
  stopScan(): void;
  getLastScanResult(): string;
  setScanCallback(callback: (result: string) => void): void;
}

declare global {
  interface Window {
    NexgoScanner?: NexgoScannerInterface;
  }
}