import React, { useEffect, useRef, useState } from 'react';
import QrScanner from 'qr-scanner';

const QrReader: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [scannedResult, setScannedResult] = useState<string>('');
  const scanner = useRef<QrScanner | null>(null);

  useEffect(() => {
    if (videoRef.current) {
      // Создаем экземпляр сканера, передаем видеоэлемент
      scanner.current = new QrScanner(
        videoRef.current,
        (result) => setScannedResult(result.data),
        {
          preferredCamera: 'environment', // Основная камера (задняя) на телефонах
        }
      );
      scanner.current.start();

      // Остановить сканер при размонтировании компонента
      return () => {
        scanner.current?.stop();
      };
    }
  }, []);

  return (
    <div style={{ maxWidth: 400, margin: '2rem auto', fontFamily: 'Arial, sans-serif' }}>
      <video ref={videoRef} style={{ width: '100%', borderRadius: 8 }} />
      {scannedResult && (
        <p style={{ marginTop: 16, padding: 12, backgroundColor: '#e0f7fa', borderRadius: 6 }}>
          Your result: <strong>{scannedResult}</strong>
        </p>
      )}
    </div>
  );
};

export default QrReader;
