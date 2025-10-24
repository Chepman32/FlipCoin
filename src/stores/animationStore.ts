import { create } from 'zustand';
import { GestureState } from '../types';

interface AnimationState {
  // Wheel animation state
  wheelRotation: number;
  wheelVelocity: number;
  isWheelSpinning: boolean;

  // Card animation states
  isFromCardFlipping: boolean;
  isToCardFlipping: boolean;
  cardRotation: number;

  // Rate visualization
  rateLineAnimating: boolean;
  particlesActive: boolean;

  // Gesture states
  wheelGesture: GestureState;
  cardGesture: GestureState;

  // Global animation states
  splashComplete: boolean;
  appReady: boolean;

  // Actions
  setWheelRotation: (rotation: number) => void;
  setWheelVelocity: (velocity: number) => void;
  setIsWheelSpinning: (isSpinning: boolean) => void;
  setFromCardFlipping: (isFlipping: boolean) => void;
  setToCardFlipping: (isFlipping: boolean) => void;
  setCardRotation: (rotation: number) => void;
  setRateLineAnimating: (isAnimating: boolean) => void;
  setParticlesActive: (isActive: boolean) => void;
  setWheelGesture: (gesture: Partial<GestureState>) => void;
  setCardGesture: (gesture: Partial<GestureState>) => void;
  setSplashComplete: (complete: boolean) => void;
  setAppReady: (ready: boolean) => void;
  resetAnimations: () => void;
}

const initialGestureState: GestureState = {
  isActive: false,
  translation: { x: 0, y: 0 },
  velocity: { x: 0, y: 0 },
};

export const useAnimationStore = create<AnimationState>((set, get) => ({
  // Initial state
  wheelRotation: 0,
  wheelVelocity: 0,
  isWheelSpinning: false,
  isFromCardFlipping: false,
  isToCardFlipping: false,
  cardRotation: 0,
  rateLineAnimating: false,
  particlesActive: false,
  wheelGesture: initialGestureState,
  cardGesture: initialGestureState,
  splashComplete: false,
  appReady: false,

  // Actions
  setWheelRotation: rotation => set({ wheelRotation: rotation }),

  setWheelVelocity: velocity => set({ wheelVelocity: velocity }),

  setIsWheelSpinning: isSpinning => set({ isWheelSpinning: isSpinning }),

  setFromCardFlipping: isFlipping => set({ isFromCardFlipping: isFlipping }),

  setToCardFlipping: isFlipping => set({ isToCardFlipping: isFlipping }),

  setCardRotation: rotation => set({ cardRotation: rotation }),

  setRateLineAnimating: isAnimating => set({ rateLineAnimating: isAnimating }),

  setParticlesActive: isActive => set({ particlesActive: isActive }),

  setWheelGesture: gesture =>
    set(state => ({
      wheelGesture: { ...state.wheelGesture, ...gesture },
    })),

  setCardGesture: gesture =>
    set(state => ({
      cardGesture: { ...state.cardGesture, ...gesture },
    })),

  setSplashComplete: complete => set({ splashComplete: complete }),

  setAppReady: ready => set({ appReady: ready }),

  resetAnimations: () =>
    set({
      wheelRotation: 0,
      wheelVelocity: 0,
      isWheelSpinning: false,
      isFromCardFlipping: false,
      isToCardFlipping: false,
      cardRotation: 0,
      rateLineAnimating: false,
      particlesActive: false,
      wheelGesture: initialGestureState,
      cardGesture: initialGestureState,
    }),
}));
