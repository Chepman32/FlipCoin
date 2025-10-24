import axios from 'axios';
import {
  ExchangeRate,
  ExchangeRateAPIResponse,
  HistoricalRateAPIResponse,
} from '../types';

// API Configuration
const API_BASE_URL = 'https://v6.exchangerate-api.com/v6';
const API_KEY = 'YOUR_API_KEY_HERE'; // Replace with your actual API key

// API Client
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Rate Service
export class ExchangeRateService {
  /**
   * Get latest exchange rates for a base currency
   */
  static async getLatestRates(baseCurrency: string): Promise<Record<string, number>> {
    try {
      const response = await apiClient.get<ExchangeRateAPIResponse>(
        `/${API_KEY}/latest/${baseCurrency}`
      );

      if (response.data.result === 'success') {
        return response.data.conversion_rates;
      }

      throw new Error('Failed to fetch exchange rates');
    } catch (error) {
      console.error('Error fetching latest rates:', error);
      throw error;
    }
  }

  /**
   * Get exchange rate between two currencies
   */
  static async getRate(from: string, to: string): Promise<ExchangeRate> {
    try {
      const response = await apiClient.get<ExchangeRateAPIResponse>(
        `/${API_KEY}/pair/${from}/${to}`
      );

      if (response.data.result === 'success') {
        const rate = response.data.conversion_rates[to];

        return {
          from,
          to,
          rate,
          timestamp: response.data.time_last_update_unix * 1000,
          lastUpdated: new Date(response.data.time_last_update_utc),
        };
      }

      throw new Error('Failed to fetch exchange rate');
    } catch (error) {
      console.error(`Error fetching rate ${from} to ${to}:`, error);
      throw error;
    }
  }

  /**
   * Convert amount from one currency to another
   */
  static async convert(
    amount: number,
    from: string,
    to: string
  ): Promise<{ originalAmount: number; convertedAmount: number; rate: number }> {
    try {
      const rateData = await this.getRate(from, to);
      const convertedAmount = amount * rateData.rate;

      return {
        originalAmount: amount,
        convertedAmount,
        rate: rateData.rate,
      };
    } catch (error) {
      console.error('Error converting currency:', error);
      throw error;
    }
  }

  /**
   * Get historical rates (requires different endpoint or mock data)
   * Note: Free tier may not support this, implement caching or mock data
   */
  static async getHistoricalRates(
    from: string,
    to: string,
    days: number = 30
  ): Promise<Array<{ date: Date; rate: number }>> {
    try {
      // This is a mock implementation
      // In production, you would either:
      // 1. Use a paid API tier that supports historical data
      // 2. Store rates daily and build your own history
      // 3. Use a different API for historical data

      const currentRate = await this.getRate(from, to);
      const history: Array<{ date: Date; rate: number }> = [];

      // Generate mock historical data with some variance
      for (let i = days; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);

        // Add some random variance to simulate historical rates
        const variance = (Math.random() - 0.5) * 0.1; // ±5% variance
        const historicalRate = currentRate.rate * (1 + variance * (i / days));

        history.push({
          date,
          rate: historicalRate,
        });
      }

      return history;
    } catch (error) {
      console.error('Error fetching historical rates:', error);
      throw error;
    }
  }

  /**
   * Get supported currencies list
   */
  static async getSupportedCurrencies(): Promise<string[]> {
    try {
      const response = await apiClient.get<ExchangeRateAPIResponse>(
        `/${API_KEY}/codes`
      );

      if (response.data.result === 'success') {
        // Return list of currency codes
        return Object.keys(response.data.conversion_rates || {});
      }

      throw new Error('Failed to fetch supported currencies');
    } catch (error) {
      console.error('Error fetching supported currencies:', error);
      throw error;
    }
  }
}

// Export default instance
export default ExchangeRateService;
