export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280
} as const;

export type BreakpointKey = keyof typeof breakpoints;

export const up = (breakpoint: BreakpointKey): string => `screen and (min-width: ${breakpoints[breakpoint]}px)`;
