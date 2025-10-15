import type { SdkResult, AlignEnum, BarcodeFormatEnum, GrayLevelEnum, TypefaceEnum } from './enums';

/**
 * Font configuration entity
 */
export interface FontEntity {
  size?: number;
  bold?: boolean;
  underline?: boolean;
  height?: number;
}

/**
 * Line printing options
 */
export interface LineOptionEntity {
  lineFeed?: boolean;
  letterSpacing?: number;
  lineHeight?: number;
}

/**
 * Native Nexgo Printer interface (exposed by Android WebView)
 */
export interface NexgoPrinterInterface {
  /**
   * Initialize the printer
   * @returns SdkResult status code
   */
  initPrinter(): SdkResult;

  /**
   * Set letter spacing
   * @param spacing - Spacing value
   */
  setLetterSpacing(spacing: number): void;

  /**
   * Set gray level for printing
   * @param level - Gray level enum value
   */
  setGray(level: GrayLevelEnum): void;

  /**
   * Set typeface for printing
   * @param typeface - Typeface object (you may need to define this based on your needs)
   */
  setTypeface(typeface: TypefaceEnum): void;

  /**
   * Start printing
   * @returns SdkResult status code
   */
  startPrint(): SdkResult;
  //  * @param async - Whether to print asynchronously
  //  * @param listener - Print listener for callbacks
  // async: boolean, listener: OnPrintListener

  /**
   * Get printer status
   * @returns SdkResult status code
   */
  getStatus(): SdkResult;

  /**
   * Append string to print buffer
   * @param jsonArgsArray - JSON array of arguments
   * @returns SdkResult status code
   */
  appendPrnStr(jsonArgsArray: string): SdkResult;

  /**
   * Append image to print buffer
   * @param image - Image data (base64 string or Blob)
   * @param align - Image alignment
   * @returns SdkResult status code
   */
  appendImage(image: string | Blob, align: AlignEnum): SdkResult;

  /**
   * Append barcode to print buffer
   * @param jsonArgsArray - JSON array of arguments
   * @returns SdkResult status code
   */
  appendBarcode(jsonArgsArray: string): SdkResult;

  /**
   * Append QR code to print buffer
   * @param jsonArgsArray - JSON array of arguments
   * @returns SdkResult status code
   */
  appendQRcode(jsonArgsArray: string): SdkResult;

  /**
   * Feed paper
   * @param lines - Number of lines to feed
   */
  feedPaper(lines: number): void;

  /**
   * Cut paper
   */
  cutPaper(): void;

  /**
   * Print a test slip
   */
  printTest(): void;
}

declare global {
  interface Window {
    NexgoPrinter?: NexgoPrinterInterface;
  }
}