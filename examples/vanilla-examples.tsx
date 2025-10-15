import { NexgoSDK, AlignEnum, BarcodeFormatEnum } from 'nexgo-webview-sdk';

// Example: Using the complete SDK
function exampleFullSDK() {
  const nexgo = new NexgoSDK();

  // Check what's available
  const availability = nexgo.getAvailability();
  console.log('Device availability:', availability);

  // Initialize all devices
  const initResults = nexgo.initAll();
  console.log('Initialization results:', initResults);

  // Use printer
  if (nexgo.printer.isAvailable()) {
    nexgo.printer.appendPrnStr('Store Receipt', 32, AlignEnum.CENTER, true);
    nexgo.printer.appendPrnStr('------------------------', 24, AlignEnum.CENTER);
    nexgo.printer.appendPrnStr('Item 1', 'Total: $10.00', 24, false);
    nexgo.printer.appendQRcode('https://example.com', 200, AlignEnum.CENTER);
    nexgo.printer.feedPaper(2);
    nexgo.printer.cutPaper();
    nexgo.printer.startPrint();
  }

  // Use scanner with callback
  if (nexgo.scanner.isAvailable()) {
    nexgo.scanner.onScan((result: any) => {
      if (result.success) {
        console.log('Scanned data:', result.data);
        nexgo.beeper.success();
      } else {
        console.error('Scan error:', result.error);
        nexgo.beeper.error();
      }
    });

    nexgo.scanner.startScan({
      timeout: 30000,
      continuous: false,
    });
  }

  // Use pinpad with callback
  if (nexgo.pinpad.isAvailable()) {
    nexgo.pinpad.onPinEntry((result: any) => {
      if (result.success) {
        console.log('PIN entered:', result.encryptedPin);
        nexgo.beeper.success();
      } else {
        console.error('PIN entry error:', result.error);
        nexgo.beeper.error();
      }
    });

    nexgo.pinpad.startPinEntry({
      timeout: 60000,
      minLength: 4,
      maxLength: 6,
      message: 'Enter PIN',
    });
  }
}

// Example: Using individual devices
function exampleIndividualDevices() {
  const { NexgoPrinter, NexgoBeeper } = require('nexgo-sdk');

  const printer = new NexgoPrinter();
  const beeper = new NexgoBeeper();

  if (printer.isAvailable() && beeper.isAvailable()) {
    printer.initPrinter();
    beeper.initBeeper();

    // Print a simple receipt
    printer.appendPrnStr('Quick Print', 24, AlignEnum.CENTER);
    printer.startPrint();

    // Beep when done
    beeper.notification();
  }
}

// Example: Barcode printing
function exampleBarcodePrinting() {
  const { NexgoPrinter } = require('nexgo-sdk');

  const printer = new NexgoPrinter();

  if (printer.isAvailable()) {
    printer.initPrinter();

    // Print CODE 128 barcode
    printer.appendBarcode(
      '123456789',
      2,
      100,
      0,
      BarcodeFormatEnum.CODE_128,
      AlignEnum.CENTER,
      true
    );

    // Print EAN-13 barcode
    printer.appendBarcode(
      '1234567890123',
      2,
      80,
      2,
      BarcodeFormatEnum.EAN_13,
      AlignEnum.CENTER,
      true
    );

    printer.feedPaper(2);
    printer.startPrint();
  }
}

export { exampleFullSDK, exampleIndividualDevices, exampleBarcodePrinting };