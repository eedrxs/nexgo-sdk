import React, { useEffect, useState } from 'react';
import { useNexgo, usePrinter, useScanner } from 'nexgo-webview-sdk/react';
import { AlignEnum, BarcodeFormatEnum } from 'nexgo-webview-sdk';

// Example 1: Using the main useNexgo hook
export function FullSDKExample() {
  const { printer, scanner, pinpad, beeper, isReady, availability } = useNexgo();

  const handlePrintReceipt = () => {
    if (!printer.isReady) return;

    printer.printer.initPrinter();
    imageUrlToBase64("https://ik.imagekit.io/jnba4akcg/products_pgmy_goat_web-1024x683_KCcyShED0H.jpg").then(base64Img => {
      printer.printer.appendImage(base64Img, AlignEnum.LEFT);
      printer.printer.appendPrnStr('Store Receipt', 32, AlignEnum.CENTER, true);
      printer.printer.appendPrnStr('------------------------', 24, AlignEnum.CENTER);
      printer.printer.appendPrnStr('Item 1', '$10.00', 24, false);
      printer.printer.appendPrnStr('Item 2', '$15.00', 24, false);
      printer.printer.appendPrnStr('------------------------', 24, AlignEnum.CENTER);
      printer.printer.appendPrnStr('Total', '$25.00', 28, true);
      printer.printer.feedPaper(2);
      printer.printer.cutPaper();
      printer.printer.startPrint();

      beeper.success();
    })
  };

  const handleStartScan = () => {
    if (!scanner.isReady) return;
    scanner.startScan({ timeout: 30000 });
  };

  useEffect(() => {
    if (scanner.lastScan?.success) {
      console.log('Scanned:', scanner.lastScan.data);
      beeper.notification();
    }
  }, [scanner.lastScan, beeper]);

  if (!isReady) {
    return <div>Loading Nexgo devices...</div>;
  }

  return (
    <div>
      <h2>Nexgo SDK Example</h2>
      
      <div>
        <h3>Device Status</h3>
        <ul>
          <li>Printer: {availability.printer ? '✓' : '✗'}</li>
          <li>Scanner: {availability.scanner ? '✓' : '✗'}</li>
          <li>Pinpad: {availability.pinpad ? '✓' : '✗'}</li>
          <li>Beeper: {availability.beeper ? '✓' : '✗'}</li>
        </ul>
      </div>

      <div>
        <button onClick={handlePrintReceipt} disabled={!printer.isReady}>
          Print Receipt
        </button>
        <button onClick={handleStartScan} disabled={!scanner.isReady}>
          Start Scan
        </button>
      </div>

      {scanner.lastScan && (
        <div>
          <h3>Last Scan Result:</h3>
          <p>{scanner.lastScan.success ? scanner.lastScan.data : scanner.lastScan.error}</p>
        </div>
      )}
    </div>
  );
}

// Example 2: Using individual hooks
export function PrinterOnlyExample() {
  const { printer, isReady, error } = usePrinter();
  const [printStatus, setPrintStatus] = useState<string>('');

  const handlePrintTest = () => {
    if (!isReady) return;

    const status = printer.initPrinter();
    if (status === 0) {
      printer.printTest();
      setPrintStatus('Test print started');
    } else {
      setPrintStatus('Printer initialization failed');
    }
  };

  const handlePrintQRCode = () => {
    if (!isReady) return;

    printer.initPrinter();
    printer.appendPrnStr('Scan QR Code:', 24, AlignEnum.CENTER);
    printer.appendQRcode('https://example.com/order/12345', 250, AlignEnum.CENTER);
    printer.feedPaper(3);
    printer.startPrint();
    setPrintStatus('QR code printed');
  };

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!isReady) {
    return <div>Printer not available</div>;
  }

  return (
    <div>
      <h2>Printer Example</h2>
      <button onClick={handlePrintTest}>Print Test</button>
      <button onClick={handlePrintQRCode}>Print QR Code</button>
      {printStatus && <p>{printStatus}</p>}
    </div>
  );
}

// Example 3: Scanner with live feedback
export function ScannerExample() {
  const { scanner, isReady, lastScan, startScan, stopScan } = useScanner();
  const [isScanning, setIsScanning] = useState(false);
  const [scannedItems, setScannedItems] = useState<string[]>([]);

  const handleToggleScan = () => {
    if (isScanning) {
      stopScan();
      setIsScanning(false);
    } else {
      startScan({ continuous: true, timeout: 60000 });
      setIsScanning(true);
    }
  };

  useEffect(() => {
    if (lastScan?.success && lastScan.data) {
      setScannedItems(prev => [...prev, lastScan.data!]);
    }
  }, [lastScan]);

  if (!isReady) {
    return <div>Scanner not available</div>;
  }

  return (
    <div>
      <h2>Scanner Example</h2>
      <button onClick={handleToggleScan}>
        {isScanning ? 'Stop Scanning' : 'Start Scanning'}
      </button>

      <div>
        <h3>Scanned Items ({scannedItems.length}):</h3>
        <ul>
          {scannedItems.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      {lastScan?.error && (
        <div style={{ color: 'red' }}>
          Error: {lastScan.error}
        </div>
      )}
    </div>
  );
}

// Example 4: Complete POS workflow
export function POSExample() {
  const { printer, scanner, beeper, availability } = useNexgo();
  const [items, setItems] = useState<Array<{ barcode: string; name: string; price: number }>>([]);
  const [total, setTotal] = useState(0);

  // Mock product database
  const products: Record<string, { name: string; price: number }> = {
    '123456789': { name: 'Product A', price: 10.99 },
    '987654321': { name: 'Product B', price: 15.49 },
    '555555555': { name: 'Product C', price: 7.99 },
  };

  useEffect(() => {
    if (scanner.lastScan?.success && scanner.lastScan.data) {
      const barcode = scanner.lastScan.data;
      const product = products[barcode];

      if (product) {
        setItems(prev => [...prev, { barcode, ...product }]);
        setTotal(prev => prev + product.price);
        beeper.success();
      } else {
        // beeper.error();
      }
    }
  }, [scanner.lastScan]);

  const handleStartScanning = () => {
    if (scanner.isReady) {
      scanner.startScan({ continuous: true });
    }
  };

  const handleStopScanning = () => {
    if (scanner.isReady) {
      scanner.stopScan();
    }
  };

  const handlePrintReceipt = () => {
    if (!printer.isReady) return;

    printer.printer.initPrinter();
    
    // Header
    printer.printer.appendPrnStr('STORE NAME', 32, AlignEnum.CENTER, true);
    printer.printer.appendPrnStr('123 Main St', 20, AlignEnum.CENTER);
    printer.printer.appendPrnStr('------------------------', 24, AlignEnum.CENTER);
    
    // Items
    items.forEach(item => {
      printer.printer.appendPrnStr(
        item.name,
        `${item.price.toFixed(2)}`,
        24,
        false
      );
    });
    
    // Total
    printer.printer.appendPrnStr('------------------------', 24, AlignEnum.CENTER);
    printer.printer.appendPrnStr(
      'TOTAL',
      `${total.toFixed(2)}`,
      28,
      true
    );
    
    // Footer
    printer.printer.feedPaper(1);
    printer.printer.appendPrnStr('Thank you!', 24, AlignEnum.CENTER);
    printer.printer.feedPaper(2);
    printer.printer.cutPaper();
    printer.printer.startPrint();

    beeper.success();
    
    // Clear cart
    setItems([]);
    setTotal(0);
  };

  return (
    <div>
      <h2>POS Example</h2>

      <div>
        <h3>Devices Status:</h3>
        <p>Printer: {availability.printer ? '✓' : '✗'}</p>
        <p>Scanner: {availability.scanner ? '✓' : '✗'}</p>
      </div>

      <div>
        <button onClick={handleStartScanning} disabled={!scanner.isReady}>
          Start Scanning
        </button>
        <button onClick={handleStopScanning} disabled={!scanner.isReady}>
          Stop Scanning
        </button>
      </div>

      <div>
        <h3>Cart Items:</h3>
        {items.length === 0 ? (
          <p>No items scanned</p>
        ) : (
          <ul>
            {items.map((item, index) => (
              <li key={index}>
                {item.name} - ${item.price.toFixed(2)}
              </li>
            ))}
          </ul>
        )}
        <h3>Total: ${total.toFixed(2)}</h3>
      </div>

      <button
        onClick={handlePrintReceipt}
        disabled={!printer.isReady || items.length === 0}
      >
        Print Receipt
      </button>
    </div>
  );
}

async function imageUrlToBase64(imgUrl: string): Promise<string> {
  const response = await fetch(imgUrl);
  const blob = await response.blob();
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Failed to convert image to Base64 string."));
      }
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}