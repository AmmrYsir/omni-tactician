import type { DamageElement, DiceType } from '../engine/types.ts';
import { DAMAGE_ELEMENT_COLORS, DICE_COLORS } from './helpers.ts';

interface ElementIconProps {
  element: DiceType | DamageElement;
  size?: number;
  className?: string;
}

export function ElementIcon({
  element,
  size = 16,
  className = '',
}: ElementIconProps) {
  const color =
    element === 'omni'
      ? DICE_COLORS.omni
      : element === 'physical'
        ? DAMAGE_ELEMENT_COLORS.physical
        : DICE_COLORS[element];

  switch (element) {
    case 'pyro':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M12.3 2.5C12.3 2.5 17 6.8 17 12.2C17 15.8 14.8 18.8 12 20.5C9.2 18.8 7 15.8 7 12.2C7 9.9 8.2 7.8 9.4 6.5C9.4 8.3 10.6 9.5 11.4 9.8C10.9 7.6 11.5 4.8 12.3 2.5Z"
            fill={color}
          />
          <path
            d="M12 12.5C13.3 13.7 14 15 14 16.4C14 17.8 13.1 18.9 12 19.5C10.9 18.9 10 17.8 10 16.4C10 15 10.7 13.7 12 12.5Z"
            fill="#fef08a"
          />
        </svg>
      );
    case 'hydro':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M12 2.5C12 2.5 6 9.6 6 14.2C6 17.7 8.7 20.5 12 20.5C15.3 20.5 18 17.7 18 14.2C18 9.6 12 2.5 12 2.5Z"
            fill={color}
          />
          <path
            d="M9.4 14.4C9.4 16.1 10.5 17.4 12 17.8"
            stroke="#e0f2fe"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'cryo':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M12 2.5V21.5M3.8 7.25L20.2 16.75M20.2 7.25L3.8 16.75"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M12 6L9.7 4.2M12 6L14.3 4.2M12 18L9.7 19.8M12 18L14.3 19.8M6.8 9L4.5 9.6M6.8 9L6.4 6.7M17.2 15L19.5 14.4M17.2 15L17.6 17.3M17.2 9L17.6 6.7M17.2 9L19.5 9.6M6.8 15L6.4 17.3M6.8 15L4.5 14.4"
            stroke={color}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="2.2" fill={color} />
        </svg>
      );
    case 'electro':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M13.5 2L5.5 13H11.5L10.2 22L18.5 10.8H12.5L13.5 2Z"
            fill={color}
          />
        </svg>
      );
    case 'anemo':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M4 9.5H14.5C16.2 9.5 17.5 8.2 17.5 6.5C17.5 4.8 16.2 3.5 14.5 3.5C13.1 3.5 12 4.4 11.7 5.6"
            stroke={color}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M3 13.5H18C19.7 13.5 21 14.8 21 16.5C21 18.2 19.7 19.5 18 19.5C16.6 19.5 15.5 18.6 15.2 17.4"
            stroke={color}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M5.5 17H11.5"
            stroke={color}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'geo':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M12 2.5L20 9.5L12 21.5L4 9.5L12 2.5Z"
            fill={color}
            fillOpacity="0.92"
          />
          <path
            d="M12 5.5L16.8 9.8L12 17.6L7.2 9.8L12 5.5Z"
            fill="#fef3c7"
            fillOpacity="0.45"
          />
        </svg>
      );
    case 'dendro':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M19.5 4.5C11.5 4.5 6 8.6 5.2 16.8C5.1 17.9 6.1 18.9 7.2 18.8C15.4 18 19.5 12.5 19.5 4.5Z"
            fill={color}
          />
          <path
            d="M6.2 17.8C9.2 14.5 12.5 11.4 16.5 8.5"
            stroke="#1a2e05"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'omni':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="omni-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#67e8f9" />
              <stop offset="35%" stopColor="#f8fafc" />
              <stop offset="70%" stopColor="#c084fc" />
              <stop offset="100%" stopColor="#fbbf24" />
            </linearGradient>
          </defs>
          <polygon
            points="12,2 15.2,8.8 22,12 15.2,15.2 12,22 8.8,15.2 2,12 8.8,8.8"
            fill="url(#omni-grad)"
            stroke="#f8fafc"
            strokeWidth="1"
          />
          <circle cx="12" cy="12" r="2.5" fill="#0b0f17" />
        </svg>
      );
    case 'physical':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M14.5 4L20 4L20 9.5L10.5 19L5 13.5L14.5 4Z"
            fill={color}
          />
          <path
            d="M4 20L8.5 15.5"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

interface StatIconProps {
  kind: 'hp' | 'energy' | 'shield' | 'frozen' | 'swords' | 'fast' | 'crown' | 'threat' | 'dice';
  size?: number;
  className?: string;
}

export function StatIcon({ kind, size = 14, className = '' }: StatIconProps) {
  switch (kind) {
    case 'hp':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 20.5C12 20.5 4 15.2 4 9.3C4 6.6 6.1 4.5 8.7 4.5C10.2 4.5 11.4 5.3 12 6.4C12.6 5.3 13.8 4.5 15.3 4.5C17.9 4.5 20 6.6 20 9.3C20 15.2 12 20.5 12 20.5Z"
            fill="#f43f5e"
          />
        </svg>
      );
    case 'energy':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5L14.8 9.2L21.5 12L14.8 14.8L12 21.5L9.2 14.8L2.5 12L9.2 9.2L12 2.5Z"
            fill="#fbbf24"
          />
        </svg>
      );
    case 'shield':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5L19.5 5.8V11.8C19.5 16.5 16.3 20.2 12 21.5C7.7 20.2 4.5 16.5 4.5 11.8V5.8L12 2.5Z"
            fill="#f59e0b"
            fillOpacity="0.25"
            stroke="#fbbf24"
            strokeWidth="2"
          />
        </svg>
      );
    case 'frozen':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3V21M4.2 7.5L19.8 16.5M19.8 7.5L4.2 16.5"
            stroke="#67e8f9"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="2.5" fill="#cffafe" />
        </svg>
      );
    case 'swords':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M5 19L19 5M19 5H13.5M19 5V10.5M5 5L10.5 10.5M13.5 13.5L19 19"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'fast':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M13 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13 2Z"
            fill="#38bdf8"
          />
        </svg>
      );
    case 'crown':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M3.5 17.5L5.5 7.5L10 11.5L12 5.5L14 11.5L18.5 7.5L20.5 17.5H3.5Z"
            fill="#fbbf24"
          />
        </svg>
      );
    case 'threat':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3L21 19H3L12 3Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M12 9.5V13.5M12 16.5H12.01"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'dice':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <polygon
            points="12,2 21,7 21,17 12,22 3,17 3,7"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        </svg>
      );
  }
}
