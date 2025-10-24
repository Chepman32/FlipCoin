// FlowRate Design System - Animation Constants

import { AnimationConfig, PhysicsConfig } from '../types';

// Spring Animation Configs
export const SpringConfigs: Record<string, AnimationConfig> = {
  default: {
    duration: 300,
    damping: 15,
    stiffness: 100,
    mass: 1,
  },
  gentle: {
    duration: 400,
    damping: 20,
    stiffness: 80,
    mass: 1,
  },
  snappy: {
    duration: 200,
    damping: 10,
    stiffness: 150,
    mass: 0.8,
  },
  bouncy: {
    duration: 500,
    damping: 8,
    stiffness: 100,
    mass: 1.2,
  },
  elastic: {
    duration: 600,
    damping: 7,
    stiffness: 80,
    mass: 1.5,
  },
};

// Physics Configs
export const PhysicsConfigs: Record<string, PhysicsConfig> = {
  wheel: {
    friction: 0.7,
    tension: 100,
    velocity: 0,
  },
  card: {
    friction: 0.5,
    tension: 120,
    velocity: 0,
  },
  particle: {
    friction: 0.3,
    tension: 80,
    velocity: 2,
  },
};

// Animation Durations (in milliseconds)
export const AnimationDurations = {
  instant: 0,
  fast: 150,
  normal: 300,
  slow: 500,
  verySlow: 800,

  // Splash Screen Animation Phases
  splash: {
    logoMaterialization: 800,
    physicsBreakdown: 800,
    vortexReformation: 800,
    transition: 600,
    total: 3000,
  },

  // UI Interactions
  tap: 100,
  swipe: 250,
  flip: 400,
  expand: 350,
  collapse: 300,

  // Transitions
  screenTransition: 400,
  modalPresentation: 500,
  fadeIn: 300,
  fadeOut: 250,
} as const;

// Easing Functions
export const Easings = {
  linear: [0.0, 0.0, 1.0, 1.0],
  easeIn: [0.42, 0.0, 1.0, 1.0],
  easeOut: [0.0, 0.0, 0.58, 1.0],
  easeInOut: [0.42, 0.0, 0.58, 1.0],
  easeInQuad: [0.55, 0.085, 0.68, 0.53],
  easeOutQuad: [0.25, 0.46, 0.45, 0.94],
  easeInCubic: [0.55, 0.055, 0.675, 0.19],
  easeOutCubic: [0.215, 0.61, 0.355, 1.0],
  spring: [0.68, -0.55, 0.265, 1.55],
} as const;

// Gesture Thresholds
export const GestureThresholds = {
  swipe: {
    minDistance: 50,
    maxDuration: 300,
    minVelocity: 0.5,
  },
  longPress: {
    duration: 500,
    maxDistance: 10,
  },
  pinch: {
    minScale: 0.5,
    maxScale: 2.0,
  },
  rotation: {
    minAngle: 5, // degrees
  },
} as const;

// Haptic Feedback Patterns
export const HapticPatterns = {
  selection: 'selection',
  impact: {
    light: 'impactLight',
    medium: 'impactMedium',
    heavy: 'impactHeavy',
  },
  notification: {
    success: 'notificationSuccess',
    warning: 'notificationWarning',
    error: 'notificationError',
  },
} as const;

// Particle System Constants
export const ParticleConstants = {
  splash: {
    count: 1000,
    size: { min: 2, max: 6 },
    speed: { min: 1, max: 3 },
    lifespan: 1500,
  },
  rateChange: {
    count: 50,
    size: { min: 1, max: 3 },
    speed: { min: 0.5, max: 1.5 },
    lifespan: 1000,
  },
  celebration: {
    count: 200,
    size: { min: 3, max: 8 },
    speed: { min: 2, max: 5 },
    lifespan: 2000,
  },
} as const;

// Physics Simulation Constants
export const PhysicsConstants = {
  gravity: 9.8, // m/s²
  airResistance: 0.99,
  restitution: 0.8, // bounciness
  friction: 0.02,
  maxVelocity: 10,
} as const;
