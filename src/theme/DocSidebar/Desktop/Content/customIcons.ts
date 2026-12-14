// Hand-drawn sidebar icons for things the free Hugeicons set doesn't have.
// Same format and style as Hugeicons: 24x24 grid, rounded 1.5 stroke in currentColor.

import type { IconSvgElement } from '@hugeicons/react';

const STROKE = {
  stroke: 'currentColor',
  strokeWidth: '1.5',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

/** Jellyfin: outline of its logo, a small triangle inside a large one. Curves scaled from the official SVG. */
export const JellyfinIcon: IconSvgElement = [
  ['path', { d: 'M12 2.5C9.49 2.5 1.39 17.17 2.63 19.65S20.15 22.1 21.37 19.65S14.52 2.5 12 2.5Z', ...STROKE, key: '0' }],
  ['path', { d: 'M12 9.78C11.17 9.78 8.48 14.65 8.89 15.47S14.71 16.29 15.11 15.47S12.84 9.78 12 9.78Z', ...STROKE, key: '1' }],
];

/** OpenSubsonic: outline of its submarine logo, facing left, with three portholes. */
export const OpenSubsonicIcon: IconSvgElement = [
  // Hull: blunt nose on the right, tapering toward the propeller on the left.
  ['path', { d: 'M5 14C5 11.5 7 10.5 9.5 10.5H16C19.5 10.5 22 12.5 22 15C22 17.5 19.5 19.5 15.5 19.5H9.5C7 19.5 5 17 5 14Z', ...STROKE, key: '0' }],
  // Conning tower, sloping down toward the nose.
  ['path', { d: 'M8.5 10.5V8.5C8.5 7.67 9.17 7 10 7H14.5C15.6 7 16.6 8.4 17.5 10.7', ...STROKE, key: '1' }],
  // Periscope.
  ['path', { d: 'M10.5 7V3.5', ...STROKE, key: '2' }],
  // Propeller.
  ['path', { d: 'M5 14.5H2.5M2.5 12.5V16.5', ...STROKE, key: '3' }],
  // Portholes.
  ['path', { d: 'M9 15H9.01M12.5 15H12.51M16 15H16.01', ...STROKE, key: '4' }],
];
