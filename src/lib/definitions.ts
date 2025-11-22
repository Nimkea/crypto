export type User = {
  id: string;
  username: string;
  passwordHash: string;
  avatar: string;
};

export type CryptoAsset = {
  symbol: string;
  name: string;
};

export type MarketData = {
  pair: string;
  price: number;
  change24h: number;
  volume24h: number;
  sparkline?: { time: number; value: number }[];
};

export type Holding = {
  symbol: string;
  name: string;
  quantity: number;
  avgPurchasePrice: number;
};

export type Transaction = {
  id: string;
  timestamp: Date;
  type: 'BUY' | 'SELL';
  symbol: string;
  quantity: number;
  price: number;
  total: number;
};
