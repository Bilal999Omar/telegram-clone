import { ThemeMode } from '../types';

export const ACCENTS = {
  blue: '#2AABEE',
  green: '#4CAF50',
  purple: '#9C27B0',
  orange: '#FF9800',
};

export type Theme = {
  mode: ThemeMode;
  accent: string;
  fontSize: number;
  background: string;
  surface: string;
  text: string;
  secondaryText: string;
  border: string;
  bubbleOut: string;
  bubbleIn: string;
};

export function buildTheme(mode: ThemeMode, accent: string, fontSize: number): Theme {
  const dark = mode === 'dark';
  return {
    mode,
    accent,
    fontSize,
    background: dark ? '#0E1621' : '#FFFFFF',
    surface: dark ? '#17212B' : '#F5F7FA',
    text: dark ? '#FFFFFF' : '#111111',
    secondaryText: dark ? '#8A9BA8' : '#6B7280',
    border: dark ? '#253340' : '#E5E7EB',
    bubbleOut: accent,
    bubbleIn: dark ? '#182533' : '#F1F3F5',
  };
}
