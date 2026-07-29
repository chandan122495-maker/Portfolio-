import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface CustomCursorProps {
  enabled: boolean;
}

export const CustomCursor: React.FC<CustomCursorProps> = ({ enabled }) => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [cursorState, setCursorState] = useState<'default' | 'hover' | 'button' | 'text'>('default');
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Check if touch device
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouchDevice(true);
      return;
    }

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      if (target.closest('button, a, input, textarea, select, [role="button"]')) {
        setCursorState('button');
      } else if (target.closest('.interactive-card, [data-cursor="hover"]')) {
        setCursorState('hover');
      } else if (target.closest('p, h1, h2, h3, h4, span')) {
        setCursorState('text');
      } else {
        setCursorState('default');
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  if (!enabled || isTouchDevice) return null;

  const variants = {
    default: {
      height: 12,
      width: 12,
      backgroundColor: 'var(--accent-color)',
      border: '0px solid transparent',
      mixBlendMode: 'difference' as const,
    },
    button: {
      height: 48,
      width: 48,
      backgroundColor: 'transparent',
      border: '2px solid var(--accent-color)',
      mixBlendMode: 'normal' as const,
    },
    hover: {
      height: 64,
      width: 64,
      backgroundColor: 'rgba(255, 255, 255, 0.08)',
      border: '1px solid rgba(255, 255, 255, 0.3)',
      mixBlendMode: 'normal' as const,
    },
    text: {
      height: 24,
      width: 24,
      backgroundColor: 'var(--accent-color)',
      opacity: 0.8,
      mixBlendMode: 'difference' as const,
    },
  };

  return (
    <>
      {/* Main Cursor Follower */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full -translate-x-1/2 -translate-y-1/2 transition-transform"
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
          ...variants[cursorState],
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 28,
          mass: 0.1,
        }}
      />
      {/* Small Precision Dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[10000] w-1.5 h-1.5 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
        }}
        transition={{
          type: 'spring',
          stiffness: 1000,
          damping: 40,
        }}
      />
    </>
  );
};
