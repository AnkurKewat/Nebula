/** Shared motion tokens — subtle, premium easing */
export const EASE_PREMIUM = [0.16, 1, 0.3, 1] as const;

export const transitionPage = {
  duration: 0.32,
  ease: EASE_PREMIUM,
} as const;

export const springCard = {
  type: "spring" as const,
  stiffness: 380,
  damping: 34,
};

/** Softer spring for drawers and sheets */
export const springDrawer = {
  type: "spring" as const,
  stiffness: 280,
  damping: 38,
  mass: 0.85,
};

export const transitionOverlay = {
  duration: 0.22,
  ease: EASE_PREMIUM,
} as const;

export const transitionModalPanel = {
  duration: 0.32,
  ease: EASE_PREMIUM,
} as const;

/** Sidebar / nav stagger */
export const navContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.035,
      delayChildren: 0.05,
    },
  },
} as const;

export const navItemVariants = {
  hidden: { opacity: 0, x: -6 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.28, ease: EASE_PREMIUM },
  },
} as const;

/** Dashboard hero micro-stagger */
export const dashboardHeroContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.055, delayChildren: 0.04 },
  },
} as const;

export const dashboardHeroItem = {
  hidden: { opacity: 0, y: 8 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.34, ease: EASE_PREMIUM },
  },
} as const;

/** Card hover — minimal lift + scale */
export const springCardHover = {
  type: "spring" as const,
  stiffness: 520,
  damping: 32,
} as const;
