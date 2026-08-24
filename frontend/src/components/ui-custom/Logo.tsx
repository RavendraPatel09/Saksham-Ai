import React from 'react';
import { motion } from 'framer-motion';
import { useAccessibility } from '@/context/AccessibilityContext';
import logoImg from '@/assets/branding/saksham-sathi-logo.png';

interface LogoProps {
  variant?: 'full' | 'compact' | 'mark';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'full',
  size = 'md',
  showTagline = true,
  className = '',
}) => {
  const { prefs } = useAccessibility();

  // Size mapping for height
  const heightClasses = {
    sm: 'h-8 md:h-9',
    md: 'h-10 md:h-12',
    lg: 'h-14 md:h-16',
    xl: 'h-20 md:h-24',
  };

  const markSizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20',
  };

  if (variant === 'mark') {
    return (
      <div className={`relative flex items-center justify-center shrink-0 ${markSizeClasses[size]} ${className}`}>
        <motion.img
          src={logoImg}
          alt="Saksham Sathi Logo"
          animate={prefs.reducedMotion ? {} : { scale: [1, 1.03, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full h-full object-contain filter drop-shadow-sm dark:drop-shadow-[0_0_10px_rgba(255,255,255,0.25)]"
        />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 group shrink-0 ${className}`}>
      <motion.div
        animate={prefs.reducedMotion ? {} : { scale: [1, 1.02, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="flex items-center"
      >
        <img
          src={logoImg}
          alt="Saksham Sathi — Saath Chalenge, Aage Badhenge"
          className={`${heightClasses[size]} w-auto object-contain transition-all duration-300 filter drop-shadow-sm dark:drop-shadow-[0_0_12px_rgba(255,255,255,0.2)]`}
        />
      </motion.div>
    </div>
  );
};
