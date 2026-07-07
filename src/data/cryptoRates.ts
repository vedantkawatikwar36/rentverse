import { useState, useEffect } from 'react';

export interface CryptoRate {
  symbol: string;
  name: string;
  priceUSD: number;
  iconColor: string;
}

export const INITIAL_RATES: Record<string, CryptoRate> = {
  BTC: { symbol: 'BTC', name: 'Bitcoin', priceUSD: 92450.0, iconColor: '#f7931a' },
  ETH: { symbol: 'ETH', name: 'Ethereum', priceUSD: 3120.5, iconColor: '#627eea' },
  SOL: { symbol: 'SOL', name: 'Solana', priceUSD: 184.75, iconColor: '#14f195' },
  USDC: { symbol: 'USDC', name: 'USD Coin', priceUSD: 1.0, iconColor: '#2775ca' },
};

export function useCryptoRates() {
  const [rates, setRates] = useState<Record<string, CryptoRate>>(INITIAL_RATES);

  useEffect(() => {
    // Periodically update price slightly to simulate live feed ticking
    const interval = setInterval(() => {
      setRates((prev) => {
        const next = { ...prev };
        Object.keys(next).forEach((key) => {
          if (key === 'USDC') return; // Keep USDC stable
          const basePrice = next[key].priceUSD;
          // Fluctuate by -0.1% to +0.1%
          const pct = 1 + (Math.random() * 0.002 - 0.001);
          next[key] = {
            ...next[key],
            priceUSD: parseFloat((basePrice * pct).toFixed(2)),
          };
        });
        return next;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return rates;
}
