import 'server-only';
import type { User, Holding, Transaction, CryptoAsset, MarketData } from './definitions';

// Mock Users
export const users: User[] = [
  { id: '1', username: 'trader_pro', passwordHash: 'hashed_password_1', avatar: 'https://i.pravatar.cc/150?u=trader_pro' },
  { id: '2', username: 'crypto_king', passwordHash: 'hashed_password_2', avatar: 'https://i.pravatar.cc/150?u=crypto_king' },
];

// Mock Crypto Assets
export const cryptoAssets: Record<string, CryptoAsset> = {
  'BTC': { symbol: 'BTC', name: 'Bitcoin' },
  'ETH': { symbol: 'ETH', name: 'Ethereum' },
  'BNB': { symbol: 'BNB', name: 'BNB' },
  'SOL': { symbol: 'SOL', name: 'Solana' },
  'XRP': { symbol: 'XRP', name: 'XRP' },
  'ADA': { symbol: 'ADA', name: 'Cardano' },
  'USDT': { symbol: 'USDT', name: 'Tether' },
};

// Mock Market Data (Prices, 24h change, etc.)
const marketDataStore: Record<string, MarketData> = {
  'BTC-USDT': { pair: 'BTC-USDT', price: 67500.50, change24h: 2.5, volume24h: 5000000000 },
  'ETH-USDT': { pair: 'ETH-USDT', price: 3500.75, change24h: -1.2, volume24h: 3000000000 },
  'BNB-USDT': { pair: 'BNB-USDT', price: 600.20, change24h: 0.8, volume24h: 800000000 },
  'SOL-USDT': { pair: 'SOL-USDT', price: 150.90, change24h: 5.1, volume24h: 1200000000 },
  'XRP-USDT': { pair: 'XRP-USDT', price: 0.52, change24h: -0.5, volume24h: 900000000 },
  'ADA-USDT': { pair: 'ADA-USDT', price: 0.45, change24h: 1.0, volume24h: 400000000 },
};

function generateSparkline() {
  const data = [];
  let lastVal = 50 + Math.random() * 50;
  for (let i = 0; i < 24; i++) {
    lastVal += (Math.random() - 0.5) * 10;
    lastVal = Math.max(10, Math.min(190, lastVal));
    data.push({ time: i, value: lastVal });
  }
  return data;
}

Object.keys(marketDataStore).forEach(pair => {
  marketDataStore[pair].sparkline = generateSparkline();
});


// Mock Balances
const balancesStore: Record<string, { asset: string; amount: number }[]> = {
  '1': [
    { asset: 'USDT', amount: 10000 },
    { asset: 'BTC', amount: 0.5 },
    { asset: 'ETH', amount: 10 },
  ],
  '2': [
    { asset: 'USDT', amount: 50000 },
    { asset: 'SOL', amount: 100 },
  ],
};

// Mock Holdings
const holdingsStore: Record<string, Holding[]> = {
  '1': [
    { symbol: 'BTC', name: 'Bitcoin', quantity: 0.5, avgPurchasePrice: 65000 },
    { symbol: 'ETH', name: 'Ethereum', quantity: 10, avgPurchasePrice: 3400 },
  ],
  '2': [
    { symbol: 'SOL', name: 'Solana', quantity: 100, avgPurchasePrice: 130 },
  ],
};

// Mock Transactions
const transactionsStore: Record<string, Transaction[]> = {
  '1': [
    { id: 'txn1', timestamp: new Date('2024-05-20T10:00:00Z'), type: 'BUY', symbol: 'BTC', quantity: 0.2, price: 66000, total: 13200 },
    { id: 'txn2', timestamp: new Date('2024-05-21T14:30:00Z'), type: 'BUY', symbol: 'ETH', quantity: 5, price: 3450, total: 17250 },
    { id: 'txn3', timestamp: new Date('2024-05-22T09:00:00Z'), type: 'SELL', symbol: 'ETH', quantity: 2, price: 3500, total: 7000 },
  ],
  '2': [
    { id: 'txn4', timestamp: new Date('2024-05-19T18:00:00Z'), type: 'BUY', symbol: 'SOL', quantity: 100, price: 130, total: 13000 },
  ],
};

// --- Data Access Functions ---

export async function getMarkets(): Promise<MarketData[]> {
  // In a real app, this would fetch from Binance API
  return Object.values(marketDataStore);
}

export async function getMarketData(pair: string): Promise<MarketData | undefined> {
  return marketDataStore[pair];
}

export async function getHoldings(userId: string): Promise<Holding[]> {
  return holdingsStore[userId] || [];
}

export async function getTransactions(userId: string): Promise<Transaction[]> {
  return transactionsStore[userId] || [];
}

export async function getBalances(userId: string): Promise<{ asset: string; amount: number }[]> {
  return balancesStore[userId] || [];
}

export async function getPortfolioSummary(userId: string) {
  const holdings = await getHoldings(userId);
  const balances = await getBalances(userId);

  let totalValue = 0;
  let totalPnl = 0;
  
  const usdtBalance = balances.find(b => b.asset === 'USDT')?.amount || 0;
  totalValue += usdtBalance;

  for (const holding of holdings) {
    const market = await getMarketData(`${holding.symbol}-USDT`);
    const currentValue = market ? market.price * holding.quantity : 0;
    const costBasis = holding.avgPurchasePrice * holding.quantity;
    const pnl = currentValue - costBasis;

    totalValue += currentValue;
    totalPnl += pnl;
  }
  
  // Simulate 24h change
  const change24hValue = totalValue * (Math.random() - 0.5) * 0.1;
  const change24hPercentage = (change24hValue / (totalValue - change24hValue)) * 100;

  return {
    totalValue,
    totalPnl,
    change24hValue,
    change24hPercentage,
  };
}

const candleStickData: Record<string, any[]> = {};
function generateCandlestickData(pair: string) {
    if (candleStickData[pair]) return candleStickData[pair];

    const data = [];
    let lastClose = marketDataStore[pair]?.price || 50000;
    let time = new Date();
    time.setDate(time.getDate() - 100);

    for (let i = 0; i < 100; i++) {
        const open = lastClose;
        const close = open + (Math.random() - 0.5) * (open * 0.05);
        const high = Math.max(open, close) * (1 + Math.random() * 0.02);
        const low = Math.min(open, close) * (1 - Math.random() * 0.02);
        const volume = Math.random() * 1000;
        
        data.push({ time: time.toISOString().split('T')[0], open, high, low, close, value: close, volume });

        lastClose = close;
        time.setDate(time.getDate() + 1);
    }
    candleStickData[pair] = data;
    return data;
}

export async function getCandlestickData(pair: string) {
    return generateCandlestickData(pair);
}
