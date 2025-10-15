import type {
  NexgoPrinterInterface,
  AlignEnum,
  FontEntity,
  BarcodeFormatEnum,
  LineOptionEntity,
  GrayLevelEnum,
} from '../types';
import { SdkResult } from '../types';

/**
 * Core Nexgo Printer wrapper class
 * Framework-agnostic implementation for printer operations
 */
export class NexgoPrinter {
  private native: NexgoPrinterInterface | null = null;

  constructor() {
    if (typeof window !== 'undefined' && window.NexgoPrinter) {
      this.native = window.NexgoPrinter;
    }
  }

  /**
   * Check if printer is available
   */
  isAvailable(): boolean {
    return this.native !== null;
  }

  /**
   * Helper to stringify LineOptionEntity if it's an object
   */
  private stringifyLineOption(
    lineOption: LineOptionEntity | boolean | null | undefined
  ): boolean | string | null {
    if (
      typeof lineOption === 'boolean' ||
      lineOption === null ||
      lineOption === undefined
    ) {
      return lineOption ?? null;
    }
    return JSON.stringify(lineOption);
  }

  /**
   * Initialize the printer
   */
  initPrinter(): SdkResult {
    if (!this.native) {
      console.error('Printer not available');
      return SdkResult.Fail;
    }
    return this.native.initPrinter();
  }

  /**
   * Get printer status
   */
  getStatus(): SdkResult {
    if (!this.native) {
      console.error('Printer not available');
      return SdkResult.Fail;
    }
    return this.native.getStatus();
  }

  /**
   * Set letter spacing
   */
  setLetterSpacing(spacing: number): void {
    if (!this.native) {
      console.error('Printer not available');
      return;
    }
    this.native.setLetterSpacing(spacing);
  }

  /**
   * Set gray level
   */
  setGray(level: GrayLevelEnum): void {
    if (!this.native) {
      console.error('Printer not available');
      return;
    }
    this.native.setGray(level);
  }

  /**
   * Append image to print buffer
   */
  appendImage(bitmap: any, align: AlignEnum): SdkResult {
    if (!this.native) {
      console.error('Printer not available');
      return SdkResult.Fail;
    }
    return this.native.appendImage(bitmap, align);
  }

  /**
   * Append string - Handles all 8 signatures
   * Single column: (text, fontSize, align, bold/lineOption)
   * Single column: (text, font, align, lineOption?)
   * Two column: (leftText, rightText, fontSize, bold/lineOption)
   * Two column: (leftText, rightText, font, lineOption?)
   */
  appendPrnStr(
    textOrLeftText: string,
    fontSizeOrEntityOrRightText: number | FontEntity | string,
    alignmentOrFontSizeOrEntity: AlignEnum | number | FontEntity | string,
    boldOrLineOption?: boolean | LineOptionEntity | null
  ): SdkResult {
    if (!this.native) {
      console.error('Printer not available');
      return SdkResult.Fail;
    }
    return this.native.appendPrnStr(
      JSON.stringify([
        textOrLeftText,
        fontSizeOrEntityOrRightText as any,
        alignmentOrFontSizeOrEntity as any,
        this.stringifyLineOption(boldOrLineOption ?? null) as any,
      ])
    );
  }

  /**
   * Append barcode - Handles both signatures
   * (content, width, height, textPosition, format, align, showHriText?)
   */
  appendBarcode(
    content: string,
    width: number,
    height: number,
    textPosition: number,
    format: BarcodeFormatEnum,
    align: AlignEnum,
    showHriText?: boolean
  ): SdkResult {
    if (!this.native) {
      console.error('Printer not available');
      return SdkResult.Fail;
    }
    return this.native.appendBarcode(
      JSON.stringify([
        content,
        width,
        height,
        textPosition,
        format,
        align,
        showHriText ?? (null as any),
      ])
    );
  }

  /**
   * Append QR code - Handles both signatures
   * Simple: (content, size, align)
   * Advanced: (content, width, height, errorCorrection, align)
   */
  appendQRcode(
    content: string,
    sizeOrWidth: number,
    alignmentOrHeight: AlignEnum | number,
    errorCorrection?: number,
    alignment?: AlignEnum
  ): SdkResult {
    if (!this.native) {
      console.error('Printer not available');
      return SdkResult.Fail;
    }
    return this.native.appendQRcode(
      JSON.stringify([
        content,
        sizeOrWidth,
        alignmentOrHeight as any,
        errorCorrection ?? (null as any),
        alignment ?? (null as any),
      ])
    );
  }

  /**
   * Feed paper by specified lines
   */
  feedPaper(lines: number): void {
    if (!this.native) {
      console.error('Printer not available');
      return;
    }
    this.native.feedPaper(lines);
  }

  /**
   * Cut paper
   */
  cutPaper(): void {
    if (!this.native) {
      console.error('Printer not available');
      return;
    }
    this.native.cutPaper();
  }

  /**
   * Start printing (executes all buffered print commands)
   */
  startPrint(): void {
    if (!this.native) {
      console.error('Printer not available');
      return;
    }
    this.native.startPrint();
  }

  /**
   * Prints a test slip
   */
  printTest(): void {
    if (!this.native) {
      console.error('Printer not available');
      return;
    }
    this.native.printTest();
  }
}