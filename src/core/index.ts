import { NexgoPrinter } from './printer';
import { NexgoScanner } from './scanner';
import { NexgoPinpad } from './pinpad';
import { NexgoBeeper } from './beeper';

/**
 * Main Nexgo SDK class
 * Provides access to all device APIs
 */
export class NexgoSDK {
  public readonly printer: NexgoPrinter;
  public readonly scanner: NexgoScanner;
  public readonly pinpad: NexgoPinpad;
  public readonly beeper: NexgoBeeper;

  constructor() {
    this.printer = new NexgoPrinter();
    this.scanner = new NexgoScanner();
    this.pinpad = new NexgoPinpad();
    this.beeper = new NexgoBeeper();
  }

  /**
   * Check if all devices are available
   */
  isFullyAvailable(): boolean {
    return (
      this.printer.isAvailable() &&
      this.scanner.isAvailable() &&
      this.pinpad.isAvailable() &&
      this.beeper.isAvailable()
    );
  }

  /**
   * Get availability status of all devices
   */
  getAvailability() {
    return {
      printer: this.printer.isAvailable(),
      scanner: this.scanner.isAvailable(),
      pinpad: this.pinpad.isAvailable(),
      beeper: this.beeper.isAvailable(),
    };
  }

  /**
   * Initialize all available devices
   */
  initAll() {
    const results = {
      printer: this.printer.isAvailable() ? this.printer.initPrinter() : null,
      scanner: this.scanner.isAvailable() ? this.scanner.initScanner() : null,
      pinpad: this.pinpad.isAvailable() ? this.pinpad.initPinpad() : null,
      beeper: this.beeper.isAvailable() ? this.beeper.initBeeper() : null,
    };
    return results;
  }
}

// Export individual device classes
export { NexgoPrinter } from './printer';
export { NexgoScanner } from './scanner';
export { NexgoPinpad } from './pinpad';
export { NexgoBeeper } from './beeper';