import { useState, useEffect } from 'react';

export const useCrypto = (symbol: string) => {
  const [price, setPrice] = useState(0);
  const [change, setChange] = useState(0);
  const [history, setHistory] = useState<{ time: string; price: number; volume: number }[]>([]);

  useEffect(() => {
    if (!symbol) return;

    // Connect to Binance WebSocket
    const ws = new WebSocket(`wss://stream.binance.com:9443/ws/${symbol.toLowerCase()}@ticker`);

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      const newPrice = parseFloat(data.c);
      const newVolume = parseFloat(data.v);
      
      setPrice(newPrice);
      setChange(parseFloat(data.P));
      
      setHistory((prev) => {
        const newHistory = [...prev, { 
          time: new Date().toLocaleTimeString(), 
          price: newPrice,
          volume: newVolume 
        }];
        // Keep only last 20 data points for performance
        return newHistory.slice(-20);
      });
    };

    // FIX: Cleanup function closes the socket when the card is deleted or symbol changes
    return () => {
      if (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING) {
        ws.close();
      }
    };
  }, [symbol]);

  return { price, change, history };
};