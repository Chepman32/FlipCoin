import { create } from 'zustand';
import { UserPreferences, PremiumStatus, PremiumFeatures } from '../types';

interface UserState extends UserPreferences {
  // Premium status
  premiumStatus: PremiumStatus;

  // Actions
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;
  addFavoriteCurrency: (currencyCode: string) => void;
  removeFavoriteCurrency: (currencyCode: string) => void;
  setNotificationsEnabled: (enabled: boolean) => void;
  setHapticFeedbackEnabled: (enabled: boolean) => void;
  setPremiumStatus: (status: PremiumStatus) => void;
  upgradeToPremium: (
    subscriptionType: 'monthly' | 'annual' | 'lifetime'
  ) => void;
  cancelPremium: () => void;
  checkPremiumExpiry: () => boolean;
}

const defaultPremiumFeatures: PremiumFeatures = {
  unlimitedCurrencies: false,
  advancedCharts: false,
  predictiveAnalytics: false,
  customThemes: false,
  offlineMode: true, // Basic offline mode is free
  exportData: false,
  noAds: false,
};

const premiumFeatures: PremiumFeatures = {
  unlimitedCurrencies: true,
  advancedCharts: true,
  predictiveAnalytics: true,
  customThemes: true,
  offlineMode: true,
  exportData: true,
  noAds: true,
};

export const useUserStore = create<UserState>((set, get) => ({
  // Initial state
  theme: 'light',
  favoritesCurrencies: ['USD', 'EUR', 'GBP', 'JPY'],
  recentPairs: [],
  notificationsEnabled: true,
  hapticFeedbackEnabled: true,
  premiumStatus: {
    isPremium: false,
    features: defaultPremiumFeatures,
  },

  // Actions
  setTheme: theme => set({ theme }),

  toggleTheme: () =>
    set(state => ({
      theme: state.theme === 'light' ? 'dark' : 'light',
    })),

  addFavoriteCurrency: currencyCode =>
    set(state => {
      if (!state.favoritesCurrencies.includes(currencyCode)) {
        return {
          favoritesCurrencies: [...state.favoritesCurrencies, currencyCode],
        };
      }
      return state;
    }),

  removeFavoriteCurrency: currencyCode =>
    set(state => ({
      favoritesCurrencies: state.favoritesCurrencies.filter(
        code => code !== currencyCode
      ),
    })),

  setNotificationsEnabled: enabled => set({ notificationsEnabled: enabled }),

  setHapticFeedbackEnabled: enabled =>
    set({ hapticFeedbackEnabled: enabled }),

  setPremiumStatus: status => set({ premiumStatus: status }),

  upgradeToPremium: subscriptionType => {
    const expiresAt = new Date();
    if (subscriptionType === 'monthly') {
      expiresAt.setMonth(expiresAt.getMonth() + 1);
    } else if (subscriptionType === 'annual') {
      expiresAt.setFullYear(expiresAt.getFullYear() + 1);
    } else {
      // Lifetime - set far future date
      expiresAt.setFullYear(expiresAt.getFullYear() + 100);
    }

    set({
      premiumStatus: {
        isPremium: true,
        subscriptionType,
        expiresAt,
        features: premiumFeatures,
      },
    });
  },

  cancelPremium: () =>
    set({
      premiumStatus: {
        isPremium: false,
        features: defaultPremiumFeatures,
      },
    }),

  checkPremiumExpiry: () => {
    const { premiumStatus } = get();
    if (
      premiumStatus.isPremium &&
      premiumStatus.expiresAt &&
      new Date() > premiumStatus.expiresAt
    ) {
      get().cancelPremium();
      return false;
    }
    return premiumStatus.isPremium;
  },
}));
