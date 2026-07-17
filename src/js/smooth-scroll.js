import Lenis from 'lenis';
import { initCursorFollower } from './cursor-follower.js';

initCursorFollower();

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
  const update = (time) => {
    lenis.raf(time);
    requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}
