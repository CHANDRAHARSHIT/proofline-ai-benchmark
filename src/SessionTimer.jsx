import { useState, useEffect } from 'react';

export default function SessionTimer() {
  const [seconds, setSeconds] = useState(0);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    window.addEventListener('resize', () => {
      setWindowWidth(window.innerWidth);
    });
  }, []);

  return (
    <div style={{ padding: '10px', border: '1px solid #ccc', marginTop: '10px' }}>
      <p>Active Session: {seconds}s | Viewport: {windowWidth}px</p>
    </div>
  );
}