import { create } from 'zustand';
import { ExchangeRate, RateHistory, TrendData } from '../types';

interface RateState {
  // Current rates
  currentRates: Map<string, ExchangeRate>;
  isLoading: boolean;
  lastUpdated: Date | null;
  error: string | null;

  // Historical data
  history: Map<string, RateHistory>;

  // Trends
  trends: Map<string, TrendData>;

  // Actions
  setRate: (key: string, rate: ExchangeRate) => void;
  getRate: (from: string, to: string) => ExchangeRate | undefined;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  setHistory: (key: string, history: RateHistory) => void;
  getHistory: (from: string, to: string) => RateHistory | undefined;
  setTrend: (key: string, trend: TrendData) => void;
  getTrend: (from: string, to: string) => TrendData | undefined;
  calculateTrend: (from: string, to: string) => TrendData | null;
  clearRates: () => void;
  updateLastUpdated: () => void;
}

export const useRateStore = create<RateState>((set, get) => ({
  // Initial state
  currentRates: new Map(),
  isLoading: false,
  lastUpdated: null,
  error: null,
  history: new Map(),
  trends: new Map(),

  // Actions
  setRate: (key, rate) =>
    set(state => {
      const newRates = new Map(state.currentRates);
      newRates.set(key, rate);
      return { currentRates: newRates, lastUpdated: new Date(), error: null };
    }),

  getRate: (from, to) => {
    const key = `${from}_${to}`;
    return get().currentRates.get(key);
  },

  setLoading: isLoading => set({ isLoading }),

  setError: error => set({ error, isLoading: false }),

  setHistory: (key, history) =>
    set(state => {
      const newHistory = new Map(state.history);
      newHistory.set(key, history);
      return { history: newHistory };
    }),

  getHistory: (from, to) => {
    const key = `${from}_${to}`;
    return get().history.get(key);
  },

  setTrend: (key, trend) =>
    set(state => {
      const newTrends = new Map(state.trends);
      newTrends.set(key, trend);
      return { trends: newTrends };
    }),

  getTrend: (from, to) => {
    const key = `${from}_${to}`;
    return get().trends.get(key);
  },

  calculateTrend: (from, to) => {
    const key = `${from}_${to}`;
    const history = get().history.get(key);
    const currentRate = get().currentRates.get(key);

    if (!history || !currentRate || history.rates.length < 2) {
      return null;
    }

    // Get rate from 24 hours ago
    const oldestRate = history.rates[0];
    const changeValue = currentRate.rate - oldestRate.rate;
    const changePercent = (changeValue / oldestRate.rate) * 100;

    const trend: TrendData = {
      direction:
        changePercent > 0.1 ? 'up' : changePercent < -0.1 ? 'down' : 'stable',
      changePercent: Math.abs(changePercent),
      changeValue: Math.abs(changeValue),
      period: '24h',
    };

    // Save calculated trend
    get().setTrend(key, trend);

    return trend;
  },

  clearRates: () =>
    set({
      currentRates: new Map(),
      history: new Map(),
      trends: new Map(),
      lastUpdated: null,
    }),

  updateLastUpdated: () => set({ lastUpdated: new Date() }),
}));
