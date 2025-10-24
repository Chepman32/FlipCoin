// Currency types
export interface Currency {
  code: string;
  name: string;
  symbol: string;
  flag: string;
  country: string;
}

export interface CurrencyPair {
  from: Currency;
  to: Currency;
}

// Exchange rate types
export interface ExchangeRate {
  from: string;
  to: string;
  rate: number;
  timestamp: number;
  lastUpdated: Date;
}

export interface RateHistory {
  currencyPair: CurrencyPair;
  rates: Array<{
    date: Date;
    rate: number;
  }>;
}

// Cache types
export interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
}

// API Response types
export interface ExchangeRateAPIResponse {
  result: string;
  documentation: string;
  terms_of_use: string;
  time_last_update_unix: number;
  time_last_update_utc: string;
  time_next_update_unix: number;
  time_next_update_utc: string;
  base_code: string;
  conversion_rates: Record<string, number>;
}

export interface HistoricalRateAPIResponse {
  result: string;
  base_code: string;
  target_code: string;
  rates: Record<string, number>;
}

// User preferences
export interface UserPreferences {
  theme: 'light' | 'dark';
  favoritesCurrencies: string[];
  recentPairs: CurrencyPair[];
  notificationsEnabled: boolean;
  hapticFeedbackEnabled: boolean;
}

// Premium types
export interface PremiumStatus {
  isPremium: boolean;
  subscriptionType?: 'monthly' | 'annual' | 'lifetime';
  expiresAt?: Date;
  features: PremiumFeatures;
}

export interface PremiumFeatures {
  unlimitedCurrencies: boolean;
  advancedCharts: boolean;
  predictiveAnalytics: boolean;
  customThemes: boolean;
  offlineMode: boolean;
  exportData: boolean;
  noAds: boolean;
}

// Animation types
export interface AnimationConfig {
  duration: number;
  damping: number;
  stiffness: number;
  mass: number;
}

export interface PhysicsConfig {
  friction: number;
  tension: number;
  velocity: number;
}

// Gesture types
export interface GestureState {
  isActive: boolean;
  translation: { x: number; y: number };
  velocity: { x: number; y: number };
}

// Chart types
export interface ChartDataPoint {
  date: Date;
  value: number;
  label?: string;
}

export interface ChartConfig {
  timeRange: '1D' | '1W' | '1M' | '3M' | '1Y' | 'ALL';
  showGrid: boolean;
  showLabels: boolean;
  animated: boolean;
}

// Trend types
export interface TrendData {
  direction: 'up' | 'down' | 'stable';
  changePercent: number;
  changeValue: number;
  period: string;
}

// Prediction types (Premium feature)
export interface PredictionData {
  predictedRate: number;
  confidence: number;
  timeframe: string;
  factors: string[];
}
