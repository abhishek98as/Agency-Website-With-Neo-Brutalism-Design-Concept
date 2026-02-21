"use client";
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Check if touch device
    const checkTouch = window.matchMedia('(pointer: coarse)').matches;
    setTimeout(() => setIsTouchDevice(checkTouch), 0);
    if (checkTouch) return;

    const cursor = cursorRef.current;
    const cursorDot = cursorDotRef.current;
    if (!cursor || !cursorDot) return;

    // Initialize centering
    gsap.set(cursor, { xPercent: -50, yPercent: -50 });
    gsap.set(cursorDot, { xPercent: -50, yPercent: -50 });

    // Mouse move handler
    const onMouseMove = (e: MouseEvent) => {
      // Fast, responsive cursor movement
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.15,
        ease: 'power2.out',
      });

      gsap.set(cursorDot, {
        x: e.clientX,
        y: e.clientY,
      });
    };

    // Hover detection for interactive elements
    const onMouseEnter = () => setIsHovering(true);
    const onMouseLeave = () => setIsHovering(false);

    // Add listeners to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, [role="button"], input, textarea, select, .cursor-hover');
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', onMouseEnter);
      el.addEventListener('mouseleave', onMouseLeave);
    });

    window.addEventListener('mousemove', onMouseMove);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', onMouseEnter);
        el.removeEventListener('mouseleave', onMouseLeave);
      });
    };
  }, []);

  // Re-attach listeners when DOM changes
  useEffect(() => {
    if (isTouchDevice) return;

    const onMouseEnter = () => setIsHovering(true);
    const onMouseLeave = () => setIsHovering(false);

    const observer = new MutationObserver(() => {
      const interactiveElements = document.querySelectorAll('a, button, [role="button"], input, textarea, select, .cursor-hover');
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', onMouseEnter);
        el.removeEventListener('mouseleave', onMouseLeave);
        el.addEventListener('mouseenter', onMouseEnter);
        el.addEventListener('mouseleave', onMouseLeave);
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, [isTouchDevice]);

  if (isTouchDevice) return null;

  return (
    <>
      {/* Main cursor ring with crosshairs */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{ willChange: 'transform' }}
      >
        <div className={`transition-transform duration-150 ${isHovering ? 'scale-150' : 'scale-100'}`}>
          <div className={`relative transition-all duration-200 ${isHovering ? 'opacity-50' : 'opacity-100'}`}>
            {/* Outer ring */}
            <div className="w-10 h-10 border-2 border-white rounded-full" />

            {/* Crosshairs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              {/* Horizontal line */}
              <div className="absolute w-3 h-[2px] bg-white -translate-x-1/2" />
              {/* Vertical line */}
              <div className="absolute w-[2px] h-3 bg-white -translate-y-1/2" />
            </div>

            {/* Corner marks */}
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-[2px] h-1 bg-white" />
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-[2px] h-1 bg-white" />
            <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-1 h-[2px] bg-white" />
            <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-1 h-[2px] bg-white" />
          </div>
        </div>
      </div>

      {/* Center dot */}
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{ willChange: 'transform' }}
      >
        <div className={`w-1 h-1 bg-neon rounded-full transition-transform duration-200 ${isHovering ? 'scale-0' : 'scale-100'}`} />
      </div>
    </>
  );
}

