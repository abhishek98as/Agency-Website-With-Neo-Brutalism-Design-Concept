"use client";
import { useCallback, useRef } from 'react';

const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';

export function useTextScramble() {
  const frameRef = useRef<number | null>(null);
  const isAnimatingRef = useRef(false);

  const scramble = useCallback((
    element: HTMLElement,
    targetText: string,
    duration: number = 800
  ) => {
    if (isAnimatingRef.current) {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    }
    
    isAnimatingRef.current = true;
    const originalText = targetText;
    const length = originalText.length;
    const startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      
      let result = '';
      const revealedChars = Math.floor(easeProgress * length);
      
      for (let i = 0; i < length; i++) {
        if (originalText[i] === ' ') {
          result += ' ';
        } else if (i < revealedChars) {
          result += originalText[i];
        } else {
          result += chars[Math.floor(Math.random() * chars.length)];
        }
      }
      
      element.textContent = result;
      
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      } else {
        element.textContent = originalText;
        isAnimatingRef.current = false;
      }
    };
    
    animate();
  }, []);

  const stop = useCallback(() => {
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    isAnimatingRef.current = false;
  }, []);

  return { scramble, stop };
}

