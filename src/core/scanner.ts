import type {
  NexgoScannerInterface,
  ScanResult,
  ScannerConfig,
} from '../types';
import { SdkResult } from '../types';

/**
 * Core Nexgo Scanner wrapper class
 * Framework-agnostic implementation for scanner operations
 */
export class NexgoScanner {
  private native: NexgoScannerInterface | null = null;
  private scanCallback: ((result: ScanResult) => void) | null = null;

  constructor() {
    if (typeof window !== 'undefined' && window.NexgoScanner) {
      this.native = window.NexgoScanner;
      this.setupNativeCallback();
    }
  }

  /**
   * Check if scanner is available
   */
  isAvailable(): boolean {
    return this.native !== null;
  }

  /**
   * Setup the native callback bridge
   */
  private setupNativeCallback(): void {
    if (!this.native) return;

    this.native.setScanCallback((resultJson: string) => {
      try {
        const result: ScanResult = JSON.parse(resultJson);
        if (this.scanCallback) {
          this.scanCallback(result);
        }
      } catch (error) {
        console.error('Failed to parse scan result:', error);
        if (this.scanCallback) {
          this.scanCallback({
            success: false,
            error: 'Failed to parse scan result',
          });
        }
      }
    });
  }

  /**
   * Initialize the scanner
   */
  initScanner(): SdkResult {
    if (!this.native) {
      console.error('Scanner not available');
      return SdkResult.Fail;
    }
    return this.native.initScanner();
  }

  /**
   * Start scanning with optional configuration
   */
  startScan(config?: ScannerConfig): void {
    if (!this.native) {
      console.error('Scanner not available');
      return;
    }
    const configStr = config ? JSON.stringify(config) : undefined;
    this.native.startScan(configStr);
  }

  /**
   * Stop scanning
   */
  stopScan(): void {
    if (!this.native) {
      console.error('Scanner not available');
      return;
    }
    this.native.stopScan();
  }

  /**
   * Get the last scan result
   */
  getLastScanResult(): ScanResult | null {
    if (!this.native) {
      console.error('Scanner not available');
      return null;
    }
    try {
      const resultJson = this.native.getLastScanResult();
      return JSON.parse(resultJson);
    } catch (error) {
      console.error('Failed to parse last scan result:', error);
      return null;
    }
  }

  /**
   * Set callback for scan results
   */
  onScan(callback: (result: ScanResult) => void): void {
    this.scanCallback = callback;
  }

  /**
   * Remove scan callback
   */
  offScan(): void {
    this.scanCallback = null;
  }
}