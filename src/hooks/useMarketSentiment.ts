import { useMemo } from 'react';

export const useMarketSentiment = (coinsData: { change: string }[]) => {
  return useMemo(() => {
    const totalChange = coinsData.reduce((acc, coin) => acc + parseFloat(coin.change), 0);
    const average = totalChange / coinsData.length;
    
    if (average > 0.5) return { label: "Bullish", color: "text-green-400", bg: "bg-green-500/10" };
    if (average < -0.5) return { label: "Bearish", color: "text-red-400", bg: "bg-red-500/10" };
    return { label: "Neutral", color: "text-slate-400", bg: "bg-slate-500/10" };
  }, [coinsData]);
};