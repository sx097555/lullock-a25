// Moonlit Canopy: a slow forest-firefly bedtime puzzle. One session, one puzzle:
// turn the rings, settle them, watch the wood grow darker and quieter,
// and close with a short breathing cue. No score, no timer, no fail state.
export const TITLE = 'Moonlit Canopy';
export const TAGLINE = 'Turn the canopy rings until the broken moon is whole again.';
export const MECHANIC = 'canopy';
export const RING_COUNT = 3;
export const MARKS_PER_RING = [7, 9, 11];
export const TOLERANCE = 0.09;
export const PALETTE = {
  skyTop: '#131a33', skyBot: '#05070f', ring: '#46538a',
  mark: '#cfd8ff', glow: '#e8eeff', text: '#dde4ff', leaf: '#5d6ea8',
};
export const PAD_BASE = [116.54, 174.61];
export const BREATH = { inhale: 3, exhale: 6, cycles: 4 };
export const STEP = 1 / 60;
