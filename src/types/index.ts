// Enums
export * from './enums';

// Printer
export type {
  FontEntity,
  LineOptionEntity,
  NexgoPrinterInterface,
} from './printer';

// Scanner
export type {
  ScanResult,
  ScannerConfig,
  NexgoScannerInterface,
} from './scanner';

// Pinpad
export type {
  PinResult,
  PinpadConfig,
  NexgoPinpadInterface,
} from './pinpad';
export { PinEntryMode } from './pinpad';

// Beeper
export type {
  NexgoBeeperInterface,
} from './beeper';
export { BeeperTone } from './beeper';