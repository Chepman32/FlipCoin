import { create } from 'zustand';
import { Currency, CurrencyPair } from '../types';
import { CURRENCIES, DEFAULT_FREE_PAIRS } from '../constants/currencies';

interface CurrencyState {
  // Selected currencies
  fromCurrency: Currency;
  toCurrency: Currency;
  amount: number;

  // Favorites and recents
  favorites: string[];
  recentPairs: CurrencyPair[];

  // Available currencies (limited for free tier)
  availableCurrencies: Currency[];
  isPremium: boolean;

  // Actions
  setFromCurrency: (currency: Currency) => void;
  setToCurrency: (currency: Currency) => void;
  setAmount: (amount: number) => void;
  swapCurrencies: () => void;
  addToFavorites: (currencyCode: string) => void;
  removeFromFavorites: (currencyCode: string) => void;
  addToRecents: (pair: CurrencyPair) => void;
  setIsPremium: (isPremium: boolean) => void;
  updateAvailableCurrencies: () => void;
}

export const useCurrencyStore = create<CurrencyState>((set, get) => ({
  // Initial state
  fromCurrency: CURRENCIES[0], // USD
  toCurrency: CURRENCIES[1], // EUR
  amount: 100,
  favorites: ['USD', 'EUR', 'GBP', 'JPY'],
  recentPairs: [],
  availableCurrencies: CURRENCIES.filter(c =>
    DEFAULT_FREE_PAIRS.includes(c.code)
  ),
  isPremium: false,

  // Actions
  setFromCurrency: currency =>
    set(state => {
      // Add to recents
      const pair: CurrencyPair = {
        from: currency,
        to: state.toCurrency,
      };
      get().addToRecents(pair);
      return { fromCurrency: currency };
    }),

  setToCurrency: currency =>
    set(state => {
      // Add to recents
      const pair: CurrencyPair = {
        from: state.fromCurrency,
        to: currency,
      };
      get().addToRecents(pair);
      return { toCurrency: currency };
    }),

  setAmount: amount => set({ amount }),

  swapCurrencies: () =>
    set(state => ({
      fromCurrency: state.toCurrency,
      toCurrency: state.fromCurrency,
    })),

  addToFavorites: currencyCode =>
    set(state => {
      if (!state.favorites.includes(currencyCode)) {
        return { favorites: [...state.favorites, currencyCode] };
      }
      return state;
    }),

  removeFromFavorites: currencyCode =>
    set(state => ({
      favorites: state.favorites.filter(code => code !== currencyCode),
    })),

  addToRecents: pair =>
    set(state => {
      // Check if pair already exists
      const exists = state.recentPairs.some(
        p => p.from.code === pair.from.code && p.to.code === pair.to.code
      );

      if (exists) {
        // Move to front
        return {
          recentPairs: [
            pair,
            ...state.recentPairs.filter(
              p => p.from.code !== pair.from.code || p.to.code !== pair.to.code
            ),
          ].slice(0, 10), // Keep only last 10
        };
      }

      return {
        recentPairs: [pair, ...state.recentPairs].slice(0, 10),
      };
    }),

  setIsPremium: isPremium => {
    set({ isPremium });
    get().updateAvailableCurrencies();
  },

  updateAvailableCurrencies: () =>
    set(state => {
      if (state.isPremium) {
        return { availableCurrencies: CURRENCIES };
      } else {
        return {
          availableCurrencies: CURRENCIES.filter(c =>
            DEFAULT_FREE_PAIRS.includes(c.code)
          ),
        };
      }
    }),
}));
