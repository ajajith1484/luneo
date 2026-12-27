import { useEffect, useLayoutEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { useReducedMotion } from 'motion/react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

let lenis = null;
const positions = new Map();

export const pauseScroll = () => {
  lenis?.stop();
  document.documentElement.classList.add('no-scroll');
};
export const resumeScroll = () => {
  lenis?.start();
  document.documentElement.classList.remove('no-scroll');
};

const jumpTo = (y) => {
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
  window.scrollTo({ top: y, behavior: 'instant' });
};

export default function SmoothScroll() {
  const { key, pathname } = useLocation();
  const action = useNavigationType();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return undefined;
    lenis = new Lenis({ duration: 1, smoothWheel: true, autoRaf: true, anchors: true });
    return () => {
      lenis.destroy();
      lenis = null;
    };
  }, [reduced]);

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
  }, []);

  // New pages open at the top; back and forward return to where the visitor was.
  useLayoutEffect(() => {
    lenis?.resize();
    jumpTo(action === 'POP' ? (positions.get(key) ?? 0) : 0);
    const save = () => positions.set(key, window.scrollY);
    window.addEventListener('scroll', save, { passive: true });
    return () => window.removeEventListener('scroll', save);
  }, [key, pathname, action]);

  return null;
}
