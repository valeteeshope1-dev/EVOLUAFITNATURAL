import React, { useState, useEffect } from 'react';

export const LiveViewerWidget: React.FC = React.memo(() => {
  const [activeViewers, setActiveViewers] = useState<number>(() => Math.floor(Math.random() * (100 - 30 + 1)) + 30);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveViewers((prev) => {
        const change = Math.random() > 0.5 ? 2 : -2;
        const next = prev + change;
        if (next < 30) return 30;
        if (next > 100) return 100;
        return next;
      });
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return <span>{activeViewers} VIEWS PAGE</span>;
});

export default LiveViewerWidget;
