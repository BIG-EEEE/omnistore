// EasyUI motion tokens: soft, physical, immediate. Springs sit close to critical damping, so nothing wobbles.
export const motionTransitions = {
  springGentle: { type: 'spring', stiffness: 170, damping: 26, mass: 0.9 },
  springSmooth: { type: 'spring', stiffness: 200, damping: 28, mass: 0.85 },
  springSnappy: { type: 'spring', stiffness: 380, damping: 30, mass: 0.5 },
  springMorph: { type: 'spring', stiffness: 220, damping: 32, mass: 1 },
  easeSoft: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
}
