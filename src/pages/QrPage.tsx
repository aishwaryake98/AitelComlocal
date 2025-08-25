import { useEffect, useState } from "react";

export default function QrPage() {
  const [qr, setQr] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/qr")
      .then(res => res.json())
      .then(data => setQr(data.qr))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "2rem" }}>
      <h1>QR Code Demo</h1>
      {qr ? (
        <img src={qr} alt="QR Code" style={{ width: 256, height: 256 }} />
      ) : (
        <p>Loading QR...</p>
      )}
    </div>
  );
}
