export const breakpoints = {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280
};
export const up = (breakpoint) => `screen and (min-width: ${breakpoints[breakpoint]}px)`;
